// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

import assert from "node:assert/strict"
import { test } from "node:test"

import { type Candidate, canonical, select } from "./lib/materials.ts"

const c = (url: string, kind: Candidate["kind"] = "video"): Candidate => ({ kind, url, title: "t", source: "s", lang: "ar", why: "w" })
const V = "https://www.youtube.com/watch?v=V2PxhB9Q0Uc"

test("every spelling of a video is one address", () => {
  for (const u of ["https://youtu.be/V2PxhB9Q0Uc?si=abc", "https://m.youtube.com/watch?v=V2PxhB9Q0Uc&t=30s", "https://www.youtube.com/embed/V2PxhB9Q0Uc"])
    assert.equal(canonical(u), V, u)
  assert.equal(canonical("https://ar.wikipedia.org/wiki/X?utm_source=a#b"), "https://ar.wikipedia.org/wiki/X")
})
test("an address that is not plain https is refused", () => {
  for (const u of ["http://a.org/x", "javascript:alert(1)", "https://user:p@a.org/", "https://a.org:8443/x", "nonsense", ""]) assert.equal(canonical(u), null, u)
})
test("barred hosts, playlists, closed books and repeats are dropped, in every spelling", () => {
  const { kept, dropped } = select([
    c(V), c("https://youtu.be/V2PxhB9Q0Uc"), c("https://www.youtube.com/@channel"), c("https://www.youtube.com/playlist?list=PL1"),
    c("https://t.me/group", "article"), c("https://DRIVE.google.com/file/1", "article"),
    c("https://some-shop.com/book.pdf", "book"), c("https://openstax.org/details/books/biology-2e", "book"),
  ])
  assert.deepEqual(kept.map((k) => k.url), [V, "https://openstax.org/details/books/biology-2e"])
  assert.equal(dropped.length, 6)
})
test("a lesson offers a choice, not a search page", () => {
  const ids = ["aaaaaaaaaaa", "bbbbbbbbbbb", "ccccccccccc", "ddddddddddd"]
  assert.equal(select(ids.map((i) => c(`https://youtu.be/${i}`))).kept.length, 3)
})
