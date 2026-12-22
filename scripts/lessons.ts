// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

/**
 * `lesson.md` for every lesson of a book, cut from its verified `textbook.md`.
 *
 *   pnpm lessons sd/g12/biology            report: placed lessons, and the ones that have no heading
 *   pnpm lessons sd/g12/biology --apply    write c<N>/l<N>/lesson.md (needs the twin gate)
 *   pnpm lessons --check                   every committed lesson.md still equals a fresh cut (CI)
 *
 * Never edit a `lesson.md`: repair the page in the twin and cut again.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

import type { Structure } from "../schema/index.ts"
import { gateReports } from "./lib/gate.ts"
import { cutLessons, lessonFile } from "./lib/lessons.ts"
import { REPO } from "./lib/tree.ts"

const argv = process.argv.slice(2)
const apply = argv.includes("--apply")
const check = argv.includes("--check")
const only = argv.filter((a) => !a.startsWith("--")).map((a) => a.replace(/\/$/, ""))
if (!only.length && !check) {
  console.error("usage: pnpm lessons <cur>/<grade>/<subject> [--apply] | --check")
  process.exit(2)
}

let bad = 0
for (const r of gateReports()) {
  const path = `${r.curriculum}/${r.grade}/${r.subject}`
  if (only.length && !only.includes(path)) continue
  const dir = join(REPO, path)
  const s = JSON.parse(readFileSync(join(dir, "structure.json"), "utf8")) as Structure
  const fileOf = (c: string, l: string) => join(dir, c, l, "lesson.md")
  const has = s.chapters.some((c) => c.lessons.some((l) => existsSync(fileOf(c.slug, l.slug))))
  if (check && !has) continue
  if (!r.gates.twin) {
    console.log(`✗ ${r.id}: lessons need the twin gate — ${r.reasons[0]}`)
    bad++
    continue
  }
  const { cuts, problems } = cutLessons(readFileSync(join(dir, "textbook.md"), "utf8"), s)
  const total = s.chapters.reduce((n, c) => n + c.lessons.length, 0)
  if (check) {
    const stale = cuts.filter((c) => {
      const f = fileOf(c.chapter, c.lesson)
      return !existsSync(f) || readFileSync(f, "utf8") !== lessonFile(r.id, s.lang, c)
    })
    for (const c of stale) problems.push(`${c.chapter}/${c.lesson}: lesson.md is not the current cut`)
  }
  for (const p of problems) console.log(`  ✗ ${p}`)
  console.log(`${problems.length ? "✗" : "✓"} ${r.id}: ${cuts.length}/${total} lessons placed`)
  if (problems.length) {
    bad++
    continue // all or nothing: a missing lesson's text would sit inside its neighbour
  }
  if (apply)
    for (const c of cuts) {
      mkdirSync(join(dir, c.chapter, c.lesson), { recursive: true })
      writeFileSync(fileOf(c.chapter, c.lesson), lessonFile(r.id, s.lang, c))
    }
}
if (bad) process.exit(1)
