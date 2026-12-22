// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

import assert from "node:assert/strict"
import { test } from "node:test"

import { type Facts, nextStage, stagesOf } from "./lib/books.ts"

const facts = (over: Partial<Facts> = {}): Facts => ({
  pdf: true, book: true, structure: true, twin: true, full: true, pages: 10, pagesDone: 10,
  lessons: 4, lessonsCut: 4, packs: 4, digests: true, materials: 4, materialsWaiting: 0, live: true, ...over,
})
const next = (over: Partial<Facts>) => nextStage(stagesOf(facts(over)))

test("the next stage is the first one the files do not prove", () => {
  assert.equal(next({}), null)
  assert.equal(next({ pdf: false }), "source")
  assert.equal(next({ book: false }), "edition", "a wrong edition comes before everything built on it")
  assert.equal(next({ twin: false, pagesDone: 9 }), "transcribe")
  assert.equal(next({ twin: false }), "verify", "all pages read, not yet landed")
  assert.equal(next({ full: false }), "verify", "a sampled twin is not finished")
  assert.equal(next({ packs: 3 }), "study")
  assert.equal(next({ digests: false }), "study", "packs without the chapter summaries")
  assert.equal(next({ live: null }), "live", "never checked is not live")
})

test("a book with no lessons cannot finish the lesson stages", () => {
  assert.equal(next({ lessons: 0, lessonsCut: 0, packs: 0, materials: 0 }), "lessons")
})
