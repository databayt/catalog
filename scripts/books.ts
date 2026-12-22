// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

/**
 * Where every textbook stands, read from the files themselves. No network, no AI. The Kun app's
 * Books, Book and Waiting tabs are this command's `--json`.
 *
 *   pnpm books [sd] [--grade g12] [--id sd-g12-biology] [--json]
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"

import type { Structure } from "../schema/index.ts"
import { type Facts, STAGES, type Waiting, nextStage, stagesOf } from "./lib/books.ts"
import { frontMatter, gateReports } from "./lib/gate.ts"
import { cutLessons } from "./lib/lessons.ts"
import { digests, packProblem } from "./lib/study.ts"
import { REPO } from "./lib/tree.ts"

const argv = process.argv.slice(2)
const at = (n: string) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : undefined)
const grade = at("grade")
const id = at("id")
const curricula = argv.filter((a) => !a.startsWith("--") && a !== grade && a !== id)
if (!curricula.length) curricula.push("sd")

const json = <T>(p: string): T | null => (existsSync(p) ? (JSON.parse(readFileSync(p, "utf8")) as T) : null)
const count = (d: string, re: RegExp) => (existsSync(d) ? readdirSync(d).filter((f) => re.test(f)).length : 0)
const list = (v: string | undefined): number[] => {
  try {
    const x = JSON.parse(v ?? "[]")
    return Array.isArray(x) ? x : []
  } catch {
    return []
  }
}
type Ledger = { blocked?: { reason: string; on: string } }
type Twins = { cdn: boolean; generatedAt: string; twins: { id: string; md: { published?: boolean } }[] }
const sensors = new Map<string, Twins | null>()

const lock = json<{ assets: Record<string, unknown> }>(join(REPO, "assets.lock.json"))!.assets
const waiting: Waiting[] = []
const books = gateReports({ curricula, grade })
  .filter((r) => !id || r.id === id)
  .map((r) => {
    const path = `${r.curriculum}/${r.grade}/${r.subject}`
    const dir = join(REPO, path)
    const work = join(REPO, ".work", path)
    const s = json<Structure>(join(dir, "structure.json"))!
    const fm = existsSync(join(dir, "textbook.md")) ? frontMatter(join(dir, "textbook.md")) : {}
    const key = `${r.curriculum}-${r.grade}`
    if (!sensors.has(key)) sensors.set(key, json<Twins>(join(REPO, ".work", "twins", `${key}.json`)))
    const sensor = sensors.get(key)
    const lessons = s.chapters.flatMap((c) => c.lessons.map((l) => join(dir, c.slug, l.slug)))
    const packs = lessons.map((d) =>
      packProblem((f) => (existsSync(join(d, f)) ? readFileSync(join(d, f), "utf8") : null))
    )
    // One line per chapter: that is what a person approves at once.
    const found = s.chapters
      .map((c) => ({
        c,
        n: c.lessons.filter(
          (l) =>
            existsSync(join(REPO, ".work", "materials", path, `${c.slug}-${l.slug}`, "pending.json")) &&
            !existsSync(join(dir, c.slug, l.slug, "materials.json"))
        ).length,
      }))
      .filter((x) => x.n)
    for (const { c } of found) waiting.push({ kind: "materials", id: r.id, text: c.title.ar ?? c.title.en ?? c.slug })
    const twin = r.gates.twin
    const facts: Facts = {
      pdf: `catalog/${path}/textbook.pdf` in lock,
      book: r.gates.book,
      structure: r.gates.structure,
      twin,
      full: fm.coverage === "full",
      pages: s.verification?.pages ?? 0,
      pagesDone: Math.max(twin ? count(join(dir, "pages-md"), /^\d+\.md$/) : 0, count(join(work, "pages-md"), /^\d+\.md$/)),
      lessons: lessons.length,
      lessonsCut: lessons.filter((d) => existsSync(join(d, "lesson.md"))).length,
      packs: packs.filter((p) => p === null).length,
      digests: packs.every((p) => p === null) && digests(s, (p) => (existsSync(join(dir, p)) ? readFileSync(join(dir, p), "utf8") : null)).every((d) => d.current),
      materials: lessons.filter((d) => existsSync(join(d, "materials.json"))).length,
      materialsWaiting: found.reduce((n, x) => n + x.n, 0),
      live: sensor?.cdn ? (sensor.twins.find((t) => t.id === r.id)?.md.published ?? null) : null,
    }
    const done = stagesOf(facts)
    const inUse = s.verification?.inUse
    const blocked = json<Ledger>(join(REPO, ".work", "ledger", `${r.id}.json`))?.blocked
    if (inUse?.verdict === "conflict")
      waiting.push({ kind: "edition", id: r.id, text: inUse.note ?? inUse.statement })
    else if (!r.gates.book && facts.pdf) waiting.push({ kind: "book", id: r.id, text: r.reasons[0] ?? "" })
    if (blocked) waiting.push({ kind: "pages", id: r.id, text: blocked.reason })
    // Its lesson packs and free links are set aside apart from its text (`loop.sh`, study).
    const study = json<Ledger>(join(REPO, ".work", "ledger", `${r.id}-study.json`))?.blocked
    if (study) waiting.push({ kind: "pages", id: r.id, text: study.reason })
    const unreadable = list(fm.unreadablePages)
    if (twin && facts.lessonsCut < facts.lessons)
      for (const p of cutLessons(readFileSync(join(dir, "textbook.md"), "utf8"), s).problems)
        waiting.push({ kind: "lesson", id: r.id, text: p })
    return {
      id: r.id,
      path,
      grade: r.grade,
      subject: r.subject,
      title: s.title,
      stages: done,
      next: nextStage(done),
      facts,
      agreement: fm.extraction === "vision" && fm.agreement ? Number(fm.agreement) : null,
      edition: s.verification?.edition ?? null,
      inUse: inUse?.verdict ?? null,
      unreadable,
      stale: packs.filter((p) => p === "stale").length,
      updatedAt: existsSync(join(dir, "textbook.md")) ? statSync(join(dir, "textbook.md")).mtime.toISOString() : null,
    }
  })

if (argv.includes("--json")) console.log(JSON.stringify({ stages: STAGES, books, waiting }))
else {
  const w = Math.max(...books.map((b) => b.id.length), 10)
  for (const b of books)
    console.log(`${b.id.padEnd(w)}  ${STAGES.map((s) => (b.stages[s] ? "●" : "○")).join("")}  ${b.next ?? "finished"}`)
  console.log(`\n${books.length} books · stages: ${STAGES.join(" → ")}`)
  for (const s of STAGES) console.log(`  ${s.padEnd(11)} ${books.filter((b) => b.stages[s]).length}`)
  console.log(`\n${waiting.length} waiting for a person`)
  for (const k of ["edition", "book", "pages", "lesson", "materials"] as const)
    console.log(`  ${k.padEnd(8)} ${waiting.filter((x) => x.kind === k).length}`)
}
