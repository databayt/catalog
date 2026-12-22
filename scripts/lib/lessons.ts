// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

/**
 * Cuts a book's verified Markdown into lessons, with no AI. A lesson starts at its own printed
 * heading, looked for near the page `structure.json` gives; a lesson that cannot be placed is a
 * problem to report, never a guess. The cuts are contiguous, so no text is lost or repeated
 * between the first lesson and the end of the book.
 */

import type { Structure } from "../../schema/index.ts"

export type LessonCut = {
  chapter: string
  lesson: string
  title: string
  /** First and last PDF page. */
  pages: [number, number]
  /** Markdown, image links relative to the lesson folder. */
  body: string
}

type Heading = { line: number; page: number; level: number; text: string }

const PAGE = /^<!-- page (\d+)\b/
/** A heading that closes a chapter, so it is never the next chapter's opening. */
const CLOSING =
  /أسئل|تمارين|تمرين|تدريب|تقويم|نشاط|أنشطة|ملخص|خلاصة|مراجع|exercise|activit|review|summary|question|exercice/i

const UNIT = /^[*#\s]*(الوحدة|الباب|القسم|الجزء|unit|part|module|unité|partie)(?!\p{L})/iu

const words = (s: string): Set<string> =>
  new Set(
    s
      .normalize("NFKC")
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .filter(Boolean)
  )

/** Share of the title's words the heading holds, and of the heading's words the title explains. */
function match(title: string, heading: string): { recall: number; precision: number } {
  const t = words(title)
  const h = words(heading)
  const both = [...t].filter((w) => h.has(w)).length
  return { recall: t.size ? both / t.size : 0, precision: h.size ? both / h.size : 0 }
}

export function cutLessons(
  textbook: string,
  s: Pick<Structure, "chapters" | "textbook" | "lang">
): { cuts: LessonCut[]; problems: string[] } {
  const lines = textbook.split("\n")
  const headings: Heading[] = []
  const pageAt: number[] = []
  let page = 0
  lines.forEach((l, line) => {
    const p = PAGE.exec(l)
    if (p) page = Number(p[1])
    pageAt.push(page)
    const h = /^(#{1,6})\s+(.*)$/.exec(l)
    if (h && page) headings.push({ line, page, level: h[1]!.length, text: h[2]! })
  })

  const offset = s.textbook?.pageNumbers === "pdf" ? 0 : (s.textbook?.pageOffset ?? null)
  const toPdf = (p: number | undefined) =>
    p === undefined || offset === null ? null : p + offset
  const title = (t: { ar?: string; en?: string }) => (s.lang === "ar" ? t.ar : t.en) ?? t.ar ?? t.en ?? ""

  const problems: string[] = []
  const starts: { chapter: string; lesson: string; title: string; line: number }[] = []
  let last = -1 // line of the last lesson heading placed

  /** The best heading after `last` within a page of `want`; the whole rest of the book when unknown. */
  const find = (name: string, want: number | null, after: number): Heading | null => {
    const min = want === null ? 0.85 : 0.7
    let best: Heading | null = null
    let score = 0
    for (const h of headings) {
      if (h.line <= after || (want !== null && Math.abs(h.page - want) > 1)) continue
      const m = match(name, h.text)
      if (m.recall < min) continue
      const v = m.recall + m.precision / 2
      if (v > score) {
        best = h
        score = v
      }
    }
    return best
  }

  for (const c of s.chapters) {
    c.lessons.forEach((l, i) => {
      const name = title(l.title)
      const h = find(name, toPdf(l.page), last)
      if (!h) {
        problems.push(
          `${c.slug}/${l.slug} «${name}»: no heading like it ${toPdf(l.page) === null ? "in the rest of the book" : `near PDF page ${toPdf(l.page)}`}`
        )
        return
      }
      let line = h.line
      if (i === 0) {
        // The chapter's title and introduction belong to its first lesson: step back over the
        // top-level headings that lead into it, but not into the previous lesson's exercises.
        for (const b of headings.filter((x) => x.line > last && x.line < h.line).reverse()) {
          const isChapter = match(title(c.title), b.text).recall >= 0.7
          // Before the book's first lesson only the chapter's own title counts: the rest is front matter.
          if (!isChapter && (b.level > 2 || last < 0)) break
          if (CLOSING.test(b.text) || h.page - b.page > 3) break
          line = b.line
        }
        // The structure may open the chapter pages earlier, where the book prints no usable heading.
        const opens = toPdf(c.page)
        if (last >= 0 && opens !== null && opens < pageAt[line]!) {
          const mark = lines.findIndex((x, n) => n > last && Number(PAGE.exec(x)?.[1]) === opens)
          const first = headings.find((x) => x.line > last && x.page === opens && !CLOSING.test(x.text))
          if (mark >= 0) line = first?.line ?? mark
        }
        // A new unit's title page, contents and goals come before its first chapter. They are told
        // from the previous lesson by the unit line printed above the title ("الوحدة الثانية").
        const above = (n: number) => lines.slice(pageAt.indexOf(pageAt[n]!) + 1, n).join(" ").trim()
        const unit = headings.find(
          (x) =>
            x.line > last &&
            x.line < line &&
            pageAt[line]! - x.page <= 6 &&
            UNIT.test(above(x.line)) &&
            above(x.line).split(/\s+/).length <= 12
        )
        if (unit && last >= 0) line = unit.line
        const top = pageAt.indexOf(pageAt[line]!)
        if (top > last && above(line).split(/\s+/).length <= 12) line = top
      }
      last = h.line
      starts.push({ chapter: c.slug, lesson: l.slug, title: name, line })
    })
  }

  const cuts = starts.map(({ chapter, lesson, title, line }, i): LessonCut => {
    let end = starts[i + 1]?.line ?? lines.length
    // A page marker just before the next lesson's heading opens that lesson's page.
    while (end > line && (lines[end - 1]!.trim() === "" || PAGE.test(lines[end - 1]!))) end--
    const text = lines
      .slice(PAGE.test(lines[line]!) ? line + 1 : line, end)
      .join("\n")
      .replace(/\]\((pages\/\d+\.webp)\)/g, "](../../$1)")
    return {
      chapter,
      lesson,
      title,
      pages: [pageAt[line]!, pageAt[end - 1]!],
      body: `<!-- page ${pageAt[line]} -->\n\n${text.trim()}\n`,
    }
  })
  for (const c of cuts)
    if (words(c.body).size < 15) problems.push(`${c.chapter}/${c.lesson} «${c.title}»: almost no text`)
  return { cuts, problems }
}

export const lessonFile = (id: string, lang: string, c: LessonCut): string =>
  `---\ntitle: ${JSON.stringify(c.title)}\nid: ${id}-${c.chapter}-${c.lesson}\nlang: ${lang}\npages: [${c.pages.join(", ")}]\n---\n\n${c.body}`
