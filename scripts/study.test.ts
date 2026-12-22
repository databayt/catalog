// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

import assert from "node:assert/strict"
import { test } from "node:test"

import type { Question } from "../schema/index.ts"
import { confirmed, digests, lessonHash, packProblem, paper, pick, share, sift } from "./lib/study.ts"

const lesson = `---
title: "x"
pages: [10, 11]
---

<!-- page 10 -->

أساسُ التكاثر **غير الجنسي** هو الانقسام الفتيلي،
وتنتج عنه أفراد

<!-- page 11 -->

متماثلة وراثياً.
`
const q = (over: Partial<Question> = {}): Question => ({
  id: "q1",
  type: "mcq",
  question: "ما أساس التكاثر غير الجنسي؟",
  options: ["الفتيلي", "الاختزالي", "التبرعم", "التجزؤ"],
  answer: "الفتيلي",
  page: 10,
  quote: "أساس التكاثر غير الجنسي هو الانقسام الفتيلي",
  difficulty: "easy",
  level: "remember",
  ...over,
})
const why = (over: Partial<Question>) => sift([q(over)], lesson).dropped[0]?.why

test("a supported question is kept, whatever the tashkeel, Markdown or page break", () => {
  assert.equal(why({}), undefined)
  assert.equal(why({ quote: "وتنتج عنه أفراد متماثلة وراثيا" }), undefined)
})

test("an unsupported or malformed question is dropped with its reason", () => {
  assert.match(why({ quote: "أساس التكاثر هو الانقسام الاختزالي" })!, /not on page 10/)
  assert.match(why({ page: 99 })!, /not in this lesson/)
  assert.match(why({ quote: undefined })!, /no page, quote/)
  assert.match(why({ quote: "الفتيلي" })!, /three words/)
  assert.match(why({ answer: "الميوزي" })!, /not an option/)
  assert.match(why({ options: ["الفتيلي", "الفتيليّ", "x", "y"] })!, /same/)
  assert.match(why({ options: ["الفتيلي", "أ", "ب"] })!, /four options/)
  for (const o of ["كل ما ذكر صحيح", "جميع الإجابات السابقة", "أ و ب", "لا شيء مما ذكر"])
    assert.match(why({ options: ["الفتيلي", "الاختزالي", "التبرعم", o] })!, /stands for/, o)
  assert.match(why({ type: "true_false", answer: "صح" })!, /true or false/)
  assert.match(why({ type: "fill_blank", answer: "الفتيلي" })!, /no blank/)
  assert.match(sift([q(), q({ id: "q2" })], lesson).dropped[0]!.why, /repeats/)
})

test("only an answer reached without the key confirms it", () => {
  assert.ok(confirmed(q(), { id: "q1", answer: "الفتيليّ" }))
  assert.ok(!confirmed(q(), { id: "q1", answer: "التبرعم" }))
  assert.ok(!confirmed(q(), { id: "q1", answer: "الفتيلي", agrees: false }), "a flawed question fails even when answered")
  assert.ok(!confirmed(q(), undefined))
  const open = q({ type: "short_answer", answer: "الفتيلي" })
  assert.ok(!confirmed(open, { id: "q1", answer: "الفتيلي" }), "written answers need the reader's own verdict")
  assert.ok(confirmed(open, { id: "q1", answer: "الميتوزي", agrees: true }))
})

test("the hash follows the lesson's text, not its front matter", () => {
  assert.equal(lessonHash(lesson.replace('"x"', '"y"')), lessonHash(lesson))
  assert.notEqual(lessonHash(lesson.replace("متماثلة", "مختلفة")), lessonHash(lesson))
})

test("a pack counts only when complete and written from today's lesson", () => {
  const files: Record<string, string> = {
    "lesson.md": lesson,
    "qbank.json": JSON.stringify({ lessonHash: lessonHash(lesson) }),
    "summary.md": "x",
    "assignments.json": "{}",
  }
  const state = (over: Record<string, string | null>) => packProblem((f) => ({ ...files, ...over })[f] ?? null)
  assert.equal(state({}), null)
  assert.equal(state({ "lesson.md": lesson + "سطر جديد" }), "stale")
  assert.equal(state({ "qbank.json": "{}" }), "no pack", "an older bank was never checked")
  assert.equal(state({ "summary.md": null }), "no pack")
  assert.equal(state({ "lesson.md": null }), "no lesson.md")
})

test("shares are whole and add up", () => {
  assert.deepEqual(share(50, [40, 35, 25]), [20, 18, 12])
  assert.equal(share(7, [1, 1, 1]).reduce((a, b) => a + b), 7)
})

const many = (n: number, level: Question["level"], tag: string) =>
  Array.from({ length: n }, (_, i) => q({ id: `${tag}${i}`, question: `${tag} ${i}`, level }))

test("an exam follows the marks per unit, spreads over lessons, and never changes by itself", () => {
  const bank = new Map([
    ["c1", new Map([["l1", many(30, "apply", "a")], ["l2", many(30, "understand", "b")]])],
    ["c2", new Map([["l1", [...many(9, "remember", "c"), ...many(2, "analyze", "d")]]])],
  ])
  const units = [
    { title: "one", chapters: ["c1"], marks: 60 },
    { title: "two", chapters: ["c2"], marks: 40 },
  ]
  const plan = { source: "g", units, levels: { remember: 20, understand: 30, apply: 40, analyze: 10 }, durationMinutes: 180, totalMarks: 100 }
  const make = () => paper(bank, plan, units, 20, { id: "final", title: "t", type: "final", durationMinutes: 180 })
  const ids = make().questions!.map((x) => x.id)
  assert.equal(ids.filter((i) => /^[ab]/.test(i)).length, 12)
  assert.equal(ids.filter((i) => /^[cd]/.test(i)).length, 8)
  assert.equal(new Set(ids).size, 20)
  assert.ok(ids.some((i) => i.startsWith("a")) && ids.some((i) => i.startsWith("b")))
  assert.deepEqual(make().questions!.map((x) => x.id), ids)
})

test("a small bank gives a shorter paper, never a repeated question", () => {
  assert.equal(pick(new Map([["l1", many(3, "apply", "a")]]), 10, "s").length, 3)
})

test("a chapter summary goes stale when one of its lessons' summaries changes", () => {
  const s = { chapters: [{ slug: "c1", lessons: [{ slug: "l1" }, { slug: "l2" }] }, { slug: "c2", lessons: [{ slug: "l1" }] }] }
  const files: Record<string, string> = { "c1/l1/summary.md": "one", "c1/l2/summary.md": "two" }
  const run = () => digests(s, (p) => files[p] ?? null)
  assert.deepEqual(run().map((d) => d.key), ["c1"], "the book waits for its last lesson")
  files["c2/l1/summary.md"] = "three"
  assert.deepEqual(run().map((d) => d.key), ["c1", "book"], "a one-lesson chapter has none")
  files["c1/summary.md"] = `---\nsourceHash: "${run()[0]!.hash}"\n---\n\ntext`
  assert.equal(run()[0]!.current, true)
  files["c1/l2/summary.md"] = "two, corrected"
  assert.equal(run()[0]!.current, false)
})
