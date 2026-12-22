// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

import assert from "node:assert/strict"
import { test } from "node:test"
import { gunzipSync } from "node:zlib"

import { compareText, storedText } from "./lib/s3.ts"

const raw = Buffer.from("# الأحياء\n\n" + "التكاثر ".repeat(200))
const s = storedText(raw)
const never = () => assert.fail("a HEAD was spent where the ETag already answers")

test("stored text is smaller and opens to the same bytes", () => {
  assert.ok(s.body.length < raw.length)
  assert.deepEqual(gunzipSync(s.body), raw)
  assert.equal(storedText(raw).etag, s.etag)
})

test("our own gzip is the same text, and an uncompressed copy is only plain", async () => {
  assert.equal(await compareText(raw, s.etag, never), "same")
  assert.equal(await compareText(raw, s.md5, never), "plain")
})

test("another machine's gzip is settled by the hash in the metadata", async () => {
  assert.equal(await compareText(raw, "f".repeat(32), async () => s.md5), "same")
})

test("other text differs, with or without a hash", async () => {
  assert.equal(await compareText(raw, "f".repeat(32), async () => "0".repeat(32)), "differs")
  assert.equal(await compareText(raw, "f".repeat(32), async () => undefined), "differs")
})
