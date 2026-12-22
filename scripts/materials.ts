// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

/**
 * Free materials of a lesson. Links only, never copies. The rules: `docs/materials.md`.
 *
 *   pnpm materials prep    <book> [--only c1/l1,…]    lessons with a pack and no materials -> .work/materials/<book>/
 *   pnpm materials check   <book> <c1/l1>             candidates.json -> live.json: allowed, answering, titled as the site says
 *   pnpm materials settle  <book> <c1/l1>             live.json + verdicts.json -> pending.json, for a person
 *   pnpm materials pending <book> [--json]            what waits for a person, by chapter
 *   pnpm materials approve <book> <c1> [--drop id,…]  pending.json -> materials.json, for one chapter
 *   pnpm materials recheck [<book>] [--apply]         links that no longer answer; --apply removes the ones that are gone
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join } from "node:path"

import { Material, type Materials, type Structure } from "../schema/index.ts"
import { gateReports } from "./lib/gate.ts"
import { type Candidate, isGone, select, suspicious, youtubeId } from "./lib/materials.ts"
import { packProblem } from "./lib/study.ts"
import { REPO } from "./lib/tree.ts"

const argv = process.argv.slice(2)
const at = (n: string) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : undefined)
const values = [at("only"), at("drop")]
const [cmd, path, target] = argv.filter((a) => !a.startsWith("--") && !values.includes(a))
const read = <T>(p: string): T => JSON.parse(readFileSync(p, "utf8")) as T
const write = (p: string, v: unknown) => writeFileSync(p, JSON.stringify(v, null, 2) + "\n")
const die = (m: string): never => {
  console.error(m)
  process.exit(1)
}
const today = () => new Date().toISOString().slice(0, 10)

function lessonsOf(book: string) {
  const dir = join(REPO, book)
  if (!existsSync(join(dir, "structure.json"))) die(`no such book: ${book}`)
  const s = read<Structure>(join(dir, "structure.json"))
  return s.chapters.flatMap((c) =>
    c.lessons.map((l) => ({
      key: `${c.slug}/${l.slug}`,
      chapter: c.slug,
      chapterTitle: c.title.ar ?? c.title.en ?? c.slug,
      title: l.title.ar ?? l.title.en ?? l.slug,
      id: `${s.id}-${c.slug}-${l.slug}`,
      scope: { curriculum: s.curriculum, grade: s.grade, subject: s.subject, chapter: c.slug, lesson: l.slug },
      dir: join(dir, c.slug, l.slug),
      work: join(REPO, ".work", "materials", book, `${c.slug}-${l.slug}`),
      subject: s.title.ar ?? s.title.en ?? s.subject,
      lang: s.lang,
    }))
  )
}
const one = () => lessonsOf(path!).find((l) => l.key === target) ?? die(`no lesson ${target} in ${path}`)

/** true: it answers · false: it is gone · null: no answer this time (a timeout, a block), which proves nothing. */
async function probe(url: string): Promise<{ alive: boolean | null; title?: string; source?: string }> {
  const yt = youtubeId(new URL(url))
  const ask = yt ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}` : url
  try {
    const r = await fetch(ask, { signal: AbortSignal.timeout(15000), headers: { "user-agent": "catalog-link-check" } })
    if (yt) {
      if (!r.ok) return { alive: isGone(r.status, true) ? false : null } // 401 and 403: private, or a block
      const o = (await r.json()) as { title?: string; author_name?: string }
      return { alive: true, title: o.title, source: o.author_name }
    }
    await r.body?.cancel()
    return { alive: r.ok ? true : isGone(r.status, false) ? false : null }
  } catch {
    return { alive: null }
  }
}

function prep() {
  if (/islamic|christian|quran|religio/.test(path!)) die("religious subjects are not searched: a person chooses those links")
  const only = at("only")?.split(",")
  const todo = lessonsOf(path!).filter((l) => {
    if (only) return only.includes(l.key)
    const pack = packProblem((f) => (existsSync(join(l.dir, f)) ? readFileSync(join(l.dir, f), "utf8") : null))
    return pack === null && !existsSync(join(l.dir, "materials.json")) && !existsSync(join(l.work, "pending.json"))
  })
  for (const l of todo) {
    rmSync(l.work, { recursive: true, force: true })
    mkdirSync(l.work, { recursive: true })
    write(join(l.work, "brief.json"), {
      subject: l.subject,
      grade: l.scope.grade,
      chapter: l.chapterTitle,
      title: l.title,
      lang: l.lang,
      summary: readFileSync(join(l.dir, "summary.md"), "utf8").replace(/^---\n[^]*?\n---\n/, "").trim(),
    })
  }
  const batches = []
  for (let i = 0; i < todo.length; i += 5) batches.push({ lessons: todo.slice(i, i + 5).map((l) => ({ key: l.key, dir: l.work })) })
  console.log(JSON.stringify({ lessons: todo.length, batches }))
}

async function check() {
  const l = one()
  const { kept, dropped } = select(read<{ materials: Candidate[] }>(join(l.work, "candidates.json")).materials)
  const seen = await Promise.all(kept.map((c) => probe(c.url)))
  const live = kept.flatMap((c, i) => {
    const p = seen[i]!
    if (p.alive !== true) {
      dropped.push({ url: c.url, why: p.alive === false ? "it does not exist, or cannot be embedded" : "it did not answer" })
      return []
    }
    // The site's own title and maker, not what a model remembers of them.
    return [{ ...c, title: p.title ?? c.title, source: p.source ?? c.source, id: `${l.id}-m${i + 1}`, checkedOn: today() }]
  })
  const good = live.filter((m) => {
    const p = Material.safeParse(m)
    if (!p.success) dropped.push({ url: m.url, why: `${p.error.issues[0]!.path.join(".")}: ${p.error.issues[0]!.message}` })
    return p.success
  })
  write(join(l.work, "live.json"), good)
  console.log(JSON.stringify({ lesson: l.key, live: good.length, dropped }))
}

function settle() {
  const l = one()
  const keep = new Set(read<{ id: string; keep: boolean }[]>(join(l.work, "verdicts.json")).filter((v) => v.keep === true).map((v) => v.id))
  const pending = read<Material[]>(join(l.work, "live.json")).filter((m) => keep.has(m.id))
  write(join(l.work, "pending.json"), pending)
  console.log(JSON.stringify({ lesson: l.key, pending: pending.length }))
}

const pendingOf = (book: string) =>
  lessonsOf(book)
    .filter((l) => existsSync(join(l.work, "pending.json")) && !existsSync(join(l.dir, "materials.json")))
    .map((l) => ({ ...l, materials: read<Material[]>(join(l.work, "pending.json")) }))

function pending() {
  const rows = pendingOf(path!)
  const chapters = [...new Set(rows.map((r) => r.chapter))].map((c) => {
    const mine = rows.filter((r) => r.chapter === c)
    return {
      chapter: c,
      title: mine[0]!.chapterTitle,
      lessons: mine.map(({ key, title, materials }) => ({ key, title, materials })),
    }
  })
  if (argv.includes("--json")) return console.log(JSON.stringify({ chapters }))
  for (const c of chapters) {
    console.log(`\n${c.chapter} ${c.title}`)
    for (const l of c.lessons)
      for (const m of l.materials) console.log(`  ${m.id}  ${m.kind}  ${m.title} — ${m.source}\n    ${m.url}\n    ${m.why}`)
  }
}

function approve() {
  const drop = new Set(at("drop")?.split(",") ?? [])
  const rows = pendingOf(path!).filter((r) => r.chapter === target)
  if (!rows.length) die(`nothing waits in ${path} ${target}`)
  const unknown = [...drop].filter((d) => !rows.some((r) => r.materials.some((m) => m.id === d)))
  if (unknown.length) die(`not in this chapter: ${unknown.join(", ")}`)
  let n = 0
  for (const r of rows) {
    const materials = r.materials.filter((m) => !drop.has(m.id))
    n += materials.length
    write(join(r.dir, "materials.json"), { scope: r.scope, approvedOn: today(), materials } satisfies Materials)
  }
  console.log(`${n} materials approved for ${rows.length} lessons of ${target}`)
}

async function recheck() {
  const apply = argv.includes("--apply")
  const books = path ? [path] : gateReports().map((r) => `${r.curriculum}/${r.grade}/${r.subject}`)
  const files = books.flatMap((b) => {
    const dir = join(REPO, b)
    return readdirSync(dir).filter((c) => /^c\d+$/.test(c)).flatMap((c) =>
      readdirSync(join(dir, c)).filter((l) => /^l\d+$/.test(l)).map((l) => join(dir, c, l, "materials.json")).filter(existsSync)
    )
  })
  const edits: (() => void)[] = []
  let gone = 0
  let silent = 0
  let total = 0
  for (const f of files) {
    const doc = read<Materials>(f)
    const seen = await Promise.all(doc.materials.map((m) => probe(m.url)))
    total += seen.length
    silent += seen.filter((s) => s.alive === null).length
    const dead = doc.materials.filter((_, i) => seen[i]!.alive === false)
    gone += dead.length
    for (const m of dead) console.log(`✗ ${m.id} ${m.url}`)
    if (dead.length) edits.push(() => write(f, { ...doc, materials: doc.materials.filter((m) => !dead.includes(m)) }))
  }
  if (apply && suspicious(gone, total)) die(`${gone} of ${total} links look gone at once: nothing removed, a person looks first`)
  if (apply) for (const e of edits) e()
  console.log(`${total} links · ${gone} gone${apply ? " and removed" : ""} · ${silent} did not answer this time`)
}

const run = { prep, check, settle, pending, approve, recheck }[cmd ?? ""]
if (!run || (cmd !== "recheck" && !path)) {
  console.error("usage: pnpm materials prep|check|settle|pending|approve|recheck <book> [<lesson or chapter>]")
  process.exit(2)
}
await run()
