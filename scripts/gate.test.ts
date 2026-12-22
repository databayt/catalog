// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

import assert from "node:assert/strict"
import { test } from "node:test"

import { unreadableProblem } from "./lib/gate.ts"

const marked = () => "- [غير مقروء]"

test("a twin that declares nothing unreadable has no problem", () => {
  assert.equal(unreadableProblem({}, 100, () => null), null)
  assert.equal(unreadableProblem({ unreadablePages: "[]" }, 100, () => null), null)
})

test("marked pages within the share pass", () => {
  assert.equal(unreadableProblem({ unreadablePages: "[3, 7]" }, 100, marked), null)
})

test("a listed page without the mark fails, and so does a missing page", () => {
  const pages: Record<number, string> = { 3: "- [غير مقروء]", 7: "clean text" }
  assert.match(unreadableProblem({ unreadablePages: "[3, 7]" }, 100, (n) => pages[n] ?? null)!, /pages 7 /)
  assert.match(unreadableProblem({ unreadablePages: "[9]" }, 100, () => null)!, /pages 9 /)
})

test("a malformed or out-of-range list fails", () => {
  for (const bad of ["13, 22", '["13"]', "[0]", "[101]", ""])
    assert.match(unreadableProblem({ unreadablePages: bad }, 100, marked)!, /not a list/)
})

test("over the share a person reviews first, and the review date lets it through", () => {
  const unreadablePages = "[1, 2, 3, 4, 5, 6]"
  assert.match(unreadableProblem({ unreadablePages }, 100, marked)!, /a person reviews/)
  assert.equal(unreadableProblem({ unreadablePages, unreadableReviewed: "2026-12-22" }, 100, marked), null)
})
