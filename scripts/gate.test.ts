// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

import assert from "node:assert/strict"
import { test } from "node:test"

import { inUseProblem, keptInUse, unreadableProblem } from "./lib/gate.ts"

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

const guide = (verdict: "confirmed" | "unconfirmed" | "conflict") => ({
  verdict,
  basis: "exam-guide" as const,
  source: "the guide, p. 6",
  statement: "the 2017 book",
  checkedOn: "2026-12-22",
})

test("only a conflict overrules a book; silence and doubt do not", () => {
  assert.match(inUseProblem({ inUse: guide("conflict") })!, /p\. 6 prescribes another book/)
  assert.equal(inUseProblem({ inUse: guide("unconfirmed") }), null)
  assert.equal(inUseProblem({ inUse: guide("confirmed") }), null)
  assert.equal(inUseProblem({}), null)
})

test("a re-verified book keeps the verdict only while its PDF is the same", () => {
  const prior = {
    book: "verified" as const,
    editionBasis: "printed" as const,
    evidence: "imprint p2",
    pdfSha256: "a".repeat(64),
    pages: 10,
    verifiedOn: "2026-10-25",
    inUse: guide("conflict"),
  }
  assert.equal(keptInUse(prior, "a".repeat(64))?.verdict, "conflict")
  assert.equal(keptInUse(prior, "b".repeat(64)), undefined)
  assert.equal(keptInUse(undefined, "a".repeat(64)), undefined)
})
