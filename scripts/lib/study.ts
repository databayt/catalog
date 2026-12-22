// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

/**
 * The lesson study pack's rules, with no AI: is a question supported by the page it names, did a
 * reader without the key reach the same answer, and which questions make an exam.
 */

import { createHash } from "node:crypto"

import type { Exam, Question } from "../../schema/index.ts"

export const lessonBody = (file: string) => file.replace(/^---\n[^]*?\n---\n/, "").trim()
export const lessonHash = (file: string) =>
  createHash("sha256").update(lessonBody(file)).digest("hex").slice(0, 16)

/** Why a lesson's study pack does not count, or null. `read` returns a file of the lesson folder. */
export function packProblem(read: (file: string) => string | null): "no lesson.md" | "no pack" | "stale" | null {
  const lesson = read("lesson.md")
  if (lesson === null) return "no lesson.md"
  const bank = read("qbank.json")
  const hash = bank === null ? undefined : (JSON.parse(bank) as { lessonHash?: string }).lessonHash
  if (!hash || read("summary.md") === null || read("assignments.json") === null) return "no pack"
  return hash === lessonHash(lesson) ? null : "stale"
}

/** Chapters with more than one lesson, and the book, get a summary of their lessons' summaries. */
export function digests(
  s: { chapters: { slug: string; lessons: { slug: string }[] }[] },
  read: (path: string) => string | null
): { key: string; source: string; hash: string; current: boolean }[] {
  const parts = s.chapters.map((c) => ({
    c,
    texts: c.lessons.map((l) => read(`${c.slug}/${l.slug}/summary.md`)),
  }))
  const all = [...parts.filter((p) => p.texts.length > 1).map((p) => ({ key: p.c.slug, texts: p.texts })), { key: "book", texts: parts.flatMap((p) => p.texts) }]
  return all.flatMap(({ key, texts }) => {
    if (!texts.length || texts.includes(null)) return [] // its lessons come first
    const source = texts.map((t) => lessonBody(t!)).join("\n\n---\n\n")
    const hash = lessonHash(source)
    const own = read(key === "book" ? "summary.md" : `${key}/summary.md`)
    return [{ key, source, hash, current: !!own?.includes(`sourceHash: "${hash}"`) }]
  })
}

/** Letters and digits only, so tashkeel, punctuation, Markdown and line breaks never matter. */
export const plain = (s: string) =>
  s
    .normalize("NFKC")
    .replace(/<!--[^]*?-->/g, " ")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()

/** `lesson.md` by PDF page. */
export function pagesOf(lesson: string): Map<number, string> {
  const out = new Map<number, string>()
  let page = 0
  for (const l of lessonBody(lesson).split("\n")) {
    const m = /^<!-- page (\d+)/.exec(l)
    if (m) page = Number(m[1])
    else out.set(page, `${out.get(page) ?? ""}${l}\n`)
  }
  return out
}

/** "All of the above", "none of these", "both a and b" (the exam guide bars them). */
const CATCH_ALL = /^(كل|جميع) (ما|الاجابات|الخيارات)|^لا (شي|توجد|يوجد)|^(ا|ب|ج) و ?(ا|ب|ج|د)( |$)|(all|none) of (the|these)/

/** Why a question may not be kept, or null. */
export function questionProblem(q: Question, pages: Map<number, string>): string | null {
  if (!q.page || !q.quote || !q.difficulty || !q.level) return "no page, quote, difficulty or level"
  const here = pages.get(q.page)
  if (here === undefined) return `page ${q.page} is not in this lesson`
  const quote = plain(q.quote)
  if (quote.split(" ").length < 3) return "the quote is under three words"
  // A sentence may run over the page break.
  if (!plain(`${here}\n${pages.get(q.page + 1) ?? ""}`).includes(quote))
    return `the quote is not on page ${q.page}`
  if (q.type === "mcq") {
    const o = q.options ?? []
    if (o.length < 4) return "fewer than four options"
    if (o.some((x) => CATCH_ALL.test(plain(x)))) return "an option stands for the other options"
    if (new Set(o.map(plain)).size !== o.length) return "two options are the same"
    if (typeof q.answer !== "string" || !o.includes(q.answer)) return "the answer is not an option"
  }
  if (q.type === "true_false" && typeof q.answer !== "boolean") return "the answer is not true or false"
  if (q.type === "fill_blank" && !/_{3,}|…|\.{4,}/.test(q.question)) return "no blank to fill"
  return null
}

/** The questions that hold up, and why each other one does not. Repeats of an earlier text go too. */
export function sift(questions: Question[], lesson: string) {
  const pages = pagesOf(lesson)
  const seen = new Set<string>()
  const kept: Question[] = []
  const dropped: { id: string; why: string }[] = []
  for (const q of questions) {
    const key = plain(q.question)
    const why = seen.has(key) ? "repeats an earlier question" : questionProblem(q, pages)
    if (why) dropped.push({ id: q.id, why })
    else {
      seen.add(key)
      kept.push(q)
    }
  }
  return { kept, dropped }
}

export type Verdict = { id: string; answer: string | boolean | null; agrees?: boolean; why?: string }

/**
 * Whether a reader who saw the lesson but not the key confirms the key. Choices are compared here;
 * for written answers the reader compares after answering, and `agrees` carries the result. A
 * question nobody answered is not confirmed.
 */
export function confirmed(q: Question, v: Verdict | undefined): boolean {
  if (!v || v.answer === null) return false
  if (q.type === "mcq") return plain(String(v.answer)) === plain(String(q.answer)) && v.agrees !== false
  if (q.type === "true_false") return v.answer === q.answer && v.agrees !== false
  return v.agrees === true
}

/** Options in an order that does not give the answer away, the same on every run. */
export const shuffled = (q: Question): Question =>
  q.options
    ? { ...q, options: [...q.options].sort((a, b) => (rank(q.id, a) < rank(q.id, b) ? -1 : 1)) }
    : q

/** How many questions a lesson should offer, by its length in words. */
export const target = (words: number) => (words < 200 ? 8 : words < 600 ? 12 : words < 2000 ? 18 : 26)

// ------------------------------------------------------------------- exams

/** A stable order that looks random: the same bank always gives the same exam. */
const rank = (seed: string, id: string) => createHash("md5").update(`${seed}:${id}`).digest("hex")

/** Whole numbers that add up to `total` in the proportion of `weights` (largest remainder). */
export function share(total: number, weights: number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0) || 1
  const raw = weights.map((w) => (total * w) / sum)
  const out = raw.map(Math.floor)
  const rest = raw.map((r, i) => [r - out[i]!, i] as const).sort((a, b) => b[0] - a[0] || a[1] - b[1])
  for (let k = 0, left = total - out.reduce((a, b) => a + b, 0); k < left; k++) out[rest[k % rest.length]![1]]!++
  return out
}

/** Weight of each thinking level; `analyze` stands for everything above it. */
export type Levels = Record<"remember" | "understand" | "apply" | "analyze", number>
export const LEVELS: Levels = { remember: 20, understand: 30, apply: 40, analyze: 10 }
const band = (q: Question): keyof Levels =>
  q.level === "evaluate" || q.level === "create" ? "analyze" : (q.level ?? "remember")

/** Lessons take turns, so one long lesson cannot fill a paper; levels follow the weights where the bank allows. */
export function pick(byLesson: Map<string, Question[]>, count: number, seed: string, levels = LEVELS): Question[] {
  const names = Object.keys(levels) as (keyof Levels)[]
  const want = share(count, names.map((n) => levels[n]))
  const queues = [...byLesson].map(([l, qs]) => ({
    l,
    used: 0,
    qs: [...qs].sort((a, b) => (rank(seed, l + a.id) < rank(seed, l + b.id) ? -1 : 1)),
  }))
  const out: Question[] = []
  const take = (ok: (q: Question) => boolean): boolean => {
    for (const u of [...queues].sort((a, b) => a.used - b.used || (rank(seed, a.l) < rank(seed, b.l) ? -1 : 1))) {
      const i = u.qs.findIndex(ok)
      if (i < 0) continue
      out.push(...u.qs.splice(i, 1))
      u.used++
      return true
    }
    return false
  }
  // Scarcest first: the higher levels have the fewest questions.
  for (const n of [...names].reverse())
    for (let k = want[names.indexOf(n)]!; k > 0 && take((q) => band(q) === n); k--);
  while (out.length < count && take(() => true));
  return out
}

/** The state exam's plan for a book, from the exam guide: `docs/blueprints/<subject id>.json`. */
export type Blueprint = {
  source: string
  units: { title: string; chapters: string[]; marks: number }[]
  levels: Levels
  durationMinutes: number
  totalMarks: number
}

export function paper(
  bank: Map<string, Map<string, Question[]>>,
  plan: Blueprint,
  units: Blueprint["units"],
  count: number,
  exam: Pick<Exam, "id" | "title" | "type"> & { durationMinutes: number }
): Exam {
  const counts = share(count, units.map((u) => u.marks))
  const questions = units.flatMap((u, i) => {
    const lessons = new Map(u.chapters.flatMap((c) => [...(bank.get(c) ?? [])].map(([l, q]) => [`${c}-${l}`, q] as const)))
    return pick(lessons, counts[i]!, `${exam.id}:${u.title}`, plan.levels)
  })
  return { ...exam, totalMarks: plan.totalMarks, passingMarks: plan.totalMarks / 2, questions }
}
