// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

/**
 * The lesson study pack's machine half. The rules, and what each step is for: `docs/study.md`.
 *
 *   pnpm study status [<book>] [--json]         per book: lessons, packs, stale packs, questions
 *   pnpm study prep   <book> [--only c1/l1,…]   lay out .work/study/<book>/<c-l>/ and print the batches
 *   pnpm study sift   <book> <c1/l1>            questions.json -> kept.json (key) + blind.json (no key)
 *   pnpm study reveal <book> <c1/l1>            freeze answers.json as first.json, then print the key
 *   pnpm study settle <book> <c1/l1>            kept.json + first.json + answers.json -> the lesson folder
 *   pnpm study exams  <book>                    chapter tests, midterm and final from the banks
 *   pnpm study digest <book> [--settle]         chapter and book summaries: lay out the stale ones, then save them
 *
 * <book> is <cur>/<grade>/<subject>.
 */

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join } from "node:path"

import { Assignment, Question, type Exam, type Structure } from "../schema/index.ts"
import { gateReports } from "./lib/gate.ts"
import {
  type Blueprint,
  LEVELS,
  type Verdict,
  confirmed,
  digests,
  lessonBody,
  lessonHash,
  packProblem,
  paper,
  pick,
  plain,
  shuffled,
  sift,
  target,
} from "./lib/study.ts"
import { REPO } from "./lib/tree.ts"

const argv = process.argv.slice(2)
const at = (name: string) => {
  const i = argv.indexOf(`--${name}`)
  return i >= 0 ? argv[i + 1] : undefined
}
const onlyArg = at("only")
const [cmd, bookArg, lessonArg] = argv.filter((a) => !a.startsWith("--") && a !== onlyArg)
const read = <T>(p: string): T => JSON.parse(readFileSync(p, "utf8")) as T
const write = (p: string, v: unknown) => writeFileSync(p, JSON.stringify(v, null, 2) + "\n")
const die = (m: string): never => {
  console.error(m)
  process.exit(1)
}

type Bank = { lessonHash?: string; questions: Question[] }
/** Below this a lesson's bank is too thin to publish, and a person or a second pass has to look. */
const FLOOR = 5

function book(path: string) {
  const dir = join(REPO, path)
  if (!existsSync(join(dir, "structure.json"))) die(`no such book: ${path}`)
  const s = read<Structure>(join(dir, "structure.json"))
  const lessons = s.chapters.flatMap((c) =>
    c.lessons.map((l) => ({
      key: `${c.slug}/${l.slug}`,
      chapter: c.slug,
      lesson: l.slug,
      title: (s.lang === "ar" ? l.title.ar : l.title.en) ?? l.title.ar ?? l.title.en ?? "",
      objectives: l.objectives ?? [],
      dir: join(dir, c.slug, l.slug),
    }))
  )
  return { path, dir, s, id: s.id, lessons, work: join(REPO, ".work", "study", path) }
}
type Book = ReturnType<typeof book>
type Lesson = Book["lessons"][number]

const lessonText = (l: Lesson) => readFileSync(join(l.dir, "lesson.md"), "utf8")
const bankOf = (l: Lesson): Bank | null => {
  const f = join(l.dir, "qbank.json")
  return existsSync(f) ? read<Bank>(f) : null
}
function packState(l: Lesson): "none" | "stale" | "current" {
  const p = packProblem((f) => (existsSync(join(l.dir, f)) ? readFileSync(join(l.dir, f), "utf8") : null))
  return p === null ? "current" : p === "stale" ? "stale" : "none"
}
const workDir = (b: Book, l: Lesson) => join(b.work, `${l.chapter}-${l.lesson}`)
const oneLesson = (b: Book) =>
  b.lessons.find((l) => l.key === lessonArg) ?? die(`no lesson ${lessonArg} in ${b.path}`)

function status() {
  const rows = gateReports()
    .map((r) => `${r.curriculum}/${r.grade}/${r.subject}`)
    .filter((p) => !bookArg || p === bookArg)
    .map(book)
    .filter((b) => bookArg || b.lessons.some((l) => existsSync(join(l.dir, "lesson.md"))))
    .map((b) => {
      const states = b.lessons.map(packState)
      return {
        id: b.id,
        lessons: b.lessons.length,
        cut: b.lessons.filter((l) => existsSync(join(l.dir, "lesson.md"))).length,
        packs: states.filter((x) => x === "current").length,
        stale: b.lessons.filter((_, i) => states[i] === "stale").map((l) => l.key),
        questions: b.lessons.reduce((n, l) => n + (bankOf(l)?.lessonHash ? bankOf(l)!.questions.length : 0), 0),
      }
    })
  if (argv.includes("--json")) return console.log(JSON.stringify(rows))
  for (const r of rows)
    console.log(
      `${r.id}: ${r.cut}/${r.lessons} lessons cut · ${r.packs} packs · ${r.questions} checked questions${r.stale.length ? ` · stale: ${r.stale.join(", ")}` : ""}`
    )
}

/** Lessons to write, grouped so one writer gets about 2,500 words and at most four lessons. */
function prep() {
  const b = book(bookArg!)
  const only = onlyArg?.split(",")
  const todo = b.lessons.filter((l) => (only ? only.includes(l.key) : packState(l) !== "current"))
  const batches: { words: number; lessons: { key: string; dir: string; target: number }[] }[] = []
  for (const l of todo) {
    if (!existsSync(join(l.dir, "lesson.md"))) die(`${l.key} has no lesson.md — run pnpm lessons ${b.path} --apply`)
    const w = workDir(b, l)
    rmSync(w, { recursive: true, force: true })
    mkdirSync(w, { recursive: true })
    const text = lessonText(l)
    const words = lessonBody(text).split(/\s+/).length
    writeFileSync(join(w, "lesson.md"), text)
    write(join(w, "brief.json"), {
      id: `${b.id}-${l.chapter}-${l.lesson}`,
      title: l.title,
      objectives: l.objectives,
      questions: target(words),
      existing: (bankOf(l)?.questions ?? []) as Question[],
    })
    const item = { key: l.key, dir: w, target: target(words) }
    const cur = batches.at(-1)
    if (cur && cur.words + words <= 2500 && cur.lessons.length < 4) {
      cur.words += words
      cur.lessons.push(item)
    } else batches.push({ words, lessons: [item] })
  }
  write(join(b.work, "batches.json"), batches)
  console.log(JSON.stringify({ lessons: todo.length, batches }))
}

function doSift() {
  const b = book(bookArg!)
  const l = oneLesson(b)
  const w = workDir(b, l)
  const raw = read<{ questions: unknown[] }>(join(w, "questions.json")).questions
  const known = new Set(read<{ existing: Question[] }>(join(w, "brief.json")).existing.map((q) => q.id))
  const malformed: { id: string; why: string }[] = []
  let n = 0
  const used = new Set<string>()
  const questions = raw.flatMap((x) => {
    const o = x as Question
    // The writer names nothing: a new question gets the next id, an old one keeps its own.
    const id = known.has(o.id) && !used.has(o.id) ? o.id : `${b.id}-${l.chapter}-${l.lesson}-n${String(++n).padStart(2, "0")}`
    used.add(id)
    const p = Question.safeParse({ ...o, id })
    if (p.success) return [p.data]
    malformed.push({ id, why: p.error.issues[0]!.message })
    return []
  })
  const { kept, dropped } = sift(questions, readFileSync(join(w, "lesson.md"), "utf8"))
  // The writer hears about a malformed assignment now, not the checker at the very end.
  read<{ assignments: Record<string, unknown>[] }>(join(w, "assignments.json")).assignments.forEach((a, i) => {
    const p = Assignment.safeParse({ ...a, id: `a${i + 1}` })
    if (!p.success)
      malformed.push({ id: `assignments.json #${i + 1}`, why: p.error.issues.map((e) => `${e.path.join(".")}: ${e.message}`).join("; ") })
  })
  const key = kept.map(shuffled)
  for (const f of ["first.json", "answers.json"]) rmSync(join(w, f), { force: true }) // answers to other questions
  write(join(w, "kept.json"), key)
  write(
    join(w, "blind.json"),
    key.map(({ id, type, question, options }) => ({ id, type, question, options }))
  )
  console.log(JSON.stringify({ lesson: l.key, written: raw.length, kept: key.length, dropped: [...malformed, ...dropped] }))
}

/** The checker's answers count as they stood before it saw the key. */
function reveal() {
  const b = book(bookArg!)
  const w = workDir(b, oneLesson(b))
  const kept = read<Question[]>(join(w, "kept.json"))
  const first = read<Verdict[]>(join(w, "answers.json"))
  const open = kept.filter((q) => !first.some((v) => v.id === q.id && v.answer !== undefined)).map((q) => q.id)
  if (open.length) die(`answer every question first (null if the lesson does not answer it): ${open.join(", ")}`)
  if (!existsSync(join(w, "first.json"))) write(join(w, "first.json"), first)
  console.log(JSON.stringify(kept.map(({ id, type, answer, explanation, quote, page, level }) => ({ id, type, answer, explanation, quote, page, level })), null, 1))
}

function settle() {
  const b = book(bookArg!)
  const l = oneLesson(b)
  const w = workDir(b, l)
  const text = readFileSync(join(w, "lesson.md"), "utf8")
  if (lessonHash(text) !== lessonHash(lessonText(l))) die(`${l.key}: the lesson changed since prep — start it again`)
  const kept = read<Question[]>(join(w, "kept.json"))
  if (!existsSync(join(w, "first.json"))) die(`${l.key}: run reveal first`)
  const first = new Map(read<Verdict[]>(join(w, "first.json")).map((v) => [v.id, v.answer]))
  const verdicts = new Map(
    read<Verdict[]>(join(w, "answers.json")).map((v) => [v.id, { ...v, answer: first.get(v.id) ?? null }])
  )
  // One question, one home: Balqalam stores a question once, by its text.
  const elsewhere = new Set(
    b.lessons.filter((x) => x !== l && packState(x) === "current").flatMap((x) => bankOf(x)!.questions.map((q) => plain(q.question)))
  )
  const questions = kept.filter((q) => confirmed(q, verdicts.get(q.id)) && !elsewhere.has(plain(q.question)))
  const refused = kept
    .filter((q) => !questions.includes(q))
    .map((q) => ({ id: q.id, why: elsewhere.has(plain(q.question)) ? "another lesson asks it" : (verdicts.get(q.id)?.why ?? "another answer, or none") }))
  write(join(w, "refused.json"), refused)
  if (questions.length < FLOOR) die(`${l.key}: only ${questions.length} questions survived, ${FLOOR} needed`)

  const summary = readFileSync(join(w, "summary.md"), "utf8").replace(/^---\n[^]*?\n---\n/, "").trim()
  if (summary.split(/\s+/).length < 25) die(`${l.key}: the summary is too short`)
  const id = `${b.id}-${l.chapter}-${l.lesson}`
  const assignments = read<{ assignments: Record<string, unknown>[] }>(join(w, "assignments.json")).assignments.map(
    (a, i) => Assignment.parse({ ...a, id: `${id}-a${i + 1}` })
  )
  const scope = { curriculum: b.s.curriculum, grade: b.s.grade, subject: b.s.subject, chapter: l.chapter, lesson: l.lesson }
  const hash = lessonHash(text)
  const quiz: Exam = {
    id: `${id}-quiz`,
    title: b.s.lang === "ar" ? `اختبار قصير: ${l.title}` : `Quiz: ${l.title}`,
    type: "quiz",
    durationMinutes: 15,
    questionIds: pick(new Map([[l.key, questions.filter((q) => q.type !== "short_answer")]]), 10, id).map((q) => q.id),
  }
  write(join(l.dir, "qbank.json"), { scope, lessonHash: hash, questions })
  write(join(l.dir, "assignments.json"), { scope, lessonHash: hash, assignments })
  // Too few short questions for a quiz: the lesson keeps its bank, and an older quiz goes.
  if (quiz.questionIds!.length < FLOOR) rmSync(join(l.dir, "exams.json"), { force: true })
  else write(join(l.dir, "exams.json"), { scope, exams: [quiz] })
  writeFileSync(
    join(l.dir, "summary.md"),
    `---\ntitle: ${JSON.stringify(l.title)}\nid: ${id}\nlang: ${b.s.lang}\nlessonHash: "${hash}"\n---\n\n${summary}\n`
  )
  console.log(JSON.stringify({ lesson: l.key, questions: questions.length, refused, assignments: assignments.length }))
}

function exams() {
  const b = book(bookArg!)
  const missing = b.lessons.filter((l) => packState(l) !== "current")
  if (missing.length) die(`${missing.length} lessons have no current pack: ${missing.slice(0, 5).map((l) => l.key).join(", ")}…`)
  const bank = new Map<string, Map<string, Question[]>>()
  for (const l of b.lessons) {
    if (!bank.has(l.chapter)) bank.set(l.chapter, new Map())
    bank.get(l.chapter)!.set(l.lesson, bankOf(l)!.questions)
  }
  const title = (t: { ar?: string; en?: string }) => (b.s.lang === "ar" ? t.ar : t.en) ?? t.ar ?? t.en ?? ""
  const file = join(REPO, "docs", "blueprints", `${b.id}.json`)
  const words = (c: string) =>
    b.lessons.filter((l) => l.chapter === c).reduce((n, l) => n + lessonBody(lessonText(l)).split(/\s+/).length, 0)
  const plan: Blueprint = existsSync(file)
    ? read<Blueprint>(file)
    : {
        source: "chapter length",
        units: b.s.chapters.map((c) => ({ title: title(c.title), chapters: [c.slug], marks: words(c.slug) })),
        levels: LEVELS,
        durationMinutes: 180,
        totalMarks: 100,
      }
  const planned = plan.units.flatMap((u) => u.chapters)
  const stray = b.s.chapters.filter((c) => planned.filter((p) => p === c.slug).length !== 1)
  if (stray.length || planned.length !== b.s.chapters.length) die(`the blueprint does not list each chapter once: ${stray.map((c) => c.slug)}`)

  const scope = { curriculum: b.s.curriculum, grade: b.s.grade, subject: b.s.subject }
  const ar = b.s.lang === "ar"
  let tests = 0
  for (const c of b.s.chapters) {
    // A one-lesson chapter is already covered by that lesson's quiz; an older chapter test goes.
    if (c.lessons.length < 2) {
      rmSync(join(b.dir, c.slug, "exams.json"), { force: true })
      continue
    }
    const lessons = new Map([...bank.get(c.slug)!].map(([l, q]) => [`${c.slug}-${l}`, q]))
    const questions = pick(lessons, 20, `${b.id}-${c.slug}-test`, plan.levels)
    write(join(b.dir, c.slug, "exams.json"), {
      scope: { ...scope, chapter: c.slug },
      exams: [
        {
          id: `${b.id}-${c.slug}-test`,
          title: ar ? `اختبار الفصل: ${title(c.title)}` : `Chapter test: ${title(c.title)}`,
          type: "chapter_test",
          durationMinutes: 45,
          questions,
        },
      ],
    })
    tests++
  }
  const half = plan.units.slice(0, Math.ceil(plan.units.length / 2))
  write(join(b.dir, "exams.json"), {
    scope,
    exams: [
      paper(bank, plan, half, 30, { id: `${b.id}-midterm`, title: ar ? "امتحان نصف العام" : "Midterm exam", type: "midterm", durationMinutes: 120 }),
      paper(bank, plan, plan.units, 50, { id: `${b.id}-final`, title: ar ? "الامتحان النهائي" : "Final exam", type: "final", durationMinutes: plan.durationMinutes }),
    ],
  })
  console.log(`${tests} chapter tests, a midterm (30) and a final (50), weighted by ${plan.source}`)
}

/** Without --settle: one source file per missing or stale summary. With it: what a model wrote goes to its folder. */
function digest() {
  const b = book(bookArg!)
  const w = join(b.work, "digest")
  const rows = digests(b.s, (p) => (existsSync(join(b.dir, p)) ? readFileSync(join(b.dir, p), "utf8") : null)).filter((d) => !d.current)
  if (!argv.includes("--settle")) {
    rmSync(w, { recursive: true, force: true })
    mkdirSync(w, { recursive: true })
    for (const d of rows) writeFileSync(join(w, `${d.key}.source.md`), d.source + "\n")
    return console.log(JSON.stringify({ dir: w, keys: rows.map((d) => d.key) }))
  }
  const saved: string[] = []
  const refused: string[] = []
  for (const d of rows) {
    const f = join(w, `${d.key}.md`)
    const text = existsSync(f) ? readFileSync(f, "utf8").replace(/^---\n[^]*?\n---\n/, "").trim() : ""
    const words = text.split(/\s+/).length
    if (words < 40 || words > 900) {
      refused.push(`${d.key}: ${text ? `${words} words` : "not written"}`)
      continue
    }
    const c = b.s.chapters.find((x) => x.slug === d.key)
    const t = (c ?? b.s).title
    const title = (b.s.lang === "ar" ? t.ar : t.en) ?? t.ar ?? t.en ?? ""
    writeFileSync(
      join(b.dir, c ? c.slug : "", "summary.md"),
      `---\ntitle: ${JSON.stringify(title)}\nid: ${b.id}${c ? `-${c.slug}` : ""}\nlang: ${b.s.lang}\nsourceHash: "${d.hash}"\n---\n\n${text}\n`
    )
    saved.push(d.key)
  }
  console.log(JSON.stringify({ saved, refused }))
}

const run = { digest, status, prep, sift: doSift, reveal, settle, exams }[cmd ?? ""]
if (!run || (cmd !== "status" && !bookArg)) {
  console.error("usage: pnpm study status [<book>] | prep <book> | sift <book> <c/l> | reveal <book> <c/l> | settle <book> <c/l> | exams <book> | digest <book>")
  process.exit(2)
}
run()
