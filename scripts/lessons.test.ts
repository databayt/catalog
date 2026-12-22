// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

import assert from "node:assert/strict"
import { test } from "node:test"

import type { Structure } from "../schema/index.ts"
import { cutLessons } from "./lib/lessons.ts"

const prose = "نص الدرس يشرح الفكرة الأساسية ويعطي أمثلة كثيرة من البيئة السودانية حتى يفهم الطالب معنى كل مصطلح جديد ورد هنا"
const book = `---
title: x
---
<!-- page 1 -->
# كتاب
<!-- page 3 -->
## 1. التكاثر
مقدمة الفصل
### 1.1 خصائص التَّكاثر Traits
${prose}
<!-- page 4 -->
![شكل](pages/4.webp)
### 1.2 فوائد التكاثر
${prose}
## أسئلة
س١
<!-- page 5 -->
الوحدة الثانية
## النظام البيئي
تمهيد الوحدة
<!-- page 6 -->
## 2. الدورات
### دورة الماء
${prose}
`
const lesson = (slug: string, ar: string, page?: number) => ({ slug, title: { ar }, page })
const structure = (l2 = "فوائد التكاثر", pages = true) =>
  ({
    lang: "ar",
    textbook: { pageNumbers: "book", pageOffset: 2 },
    chapters: [
      { slug: "c1", title: { ar: "التكاثر" }, lessons: [lesson("l1", "خصائص التكاثر", pages ? 1 : undefined), lesson("l2", l2, pages ? 2 : undefined)] },
      { slug: "c2", title: { ar: "الدورات" }, lessons: [lesson("l1", "دورة الماء", pages ? 4 : undefined)] },
    ],
  }) as unknown as Structure

test("lessons start at their own headings, chapter openings included", () => {
  const { cuts, problems } = cutLessons(book, structure())
  assert.deepEqual(problems, [])
  assert.deepEqual(cuts.map((c) => c.pages), [[3, 4], [4, 4], [5, 6]])
  assert.match(cuts[0]!.body, /مقدمة الفصل/)
  assert.match(cuts[1]!.body, /أسئلة\nس١/, "a chapter's exercises stay with its last lesson")
  assert.match(cuts[2]!.body, /الوحدة الثانية[^]*تمهيد الوحدة/)
})

test("no line is lost or repeated between the first lesson and the end", () => {
  const { cuts } = cutLessons(book, structure())
  const text = (s: string) => s.split("\n").filter((l) => l.trim() && !l.startsWith("<!-- page"))
  const all = cuts.flatMap((c) => text(c.body.replaceAll("../../pages/", "pages/")))
  assert.deepEqual(all, text(book.slice(book.indexOf("## 1. التكاثر"))))
})

test("figures resolve from the lesson folder", () => {
  assert.match(cutLessons(book, structure()).cuts[0]!.body, /\]\(\.\.\/\.\.\/pages\/4\.webp\)/)
})

test("a lesson with no such heading is reported, not guessed", () => {
  const { cuts, problems } = cutLessons(book, structure("الوراثة الجزيئية"))
  assert.equal(cuts.length, 2)
  assert.match(problems[0]!, /c1\/l2 .*near PDF page 4/)
})

test("without page numbers the headings alone still place every lesson", () => {
  assert.deepEqual(cutLessons(book, structure(undefined, false)).problems, [])
})

test("a chapter that opens pages before its first lesson keeps its introduction", () => {
  const far = book.replace("## النظام البيئي", "تمهيد طويل").replace(/<!-- page 6 -->\n## 2. الدورات/, "<!-- page 9 -->")
  const s = structure()
  s.chapters[1]!.page = 3
  s.chapters[1]!.lessons[0]!.page = 7
  const { cuts } = cutLessons(far, s)
  assert.deepEqual(cuts.map((c) => c.pages), [[3, 4], [4, 4], [5, 9]])
})

test("a unit's title page goes with the unit, not with the lesson before it", () => {
  const far = book.replace("<!-- page 6 -->", "<!-- page 6 -->\nأهداف الوحدة\n<!-- page 8 -->\nتمهيد قصير")
  const s = structure()
  s.chapters[1]!.page = 6
  s.chapters[1]!.lessons[0]!.page = 6
  const { cuts } = cutLessons(far, s)
  assert.deepEqual(cuts.map((c) => c.pages), [[3, 4], [4, 4], [5, 8]])
  assert.doesNotMatch(cuts[2]!.body, /page 5 -->\s*<!-- page 5/)
})
