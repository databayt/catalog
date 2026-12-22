// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

/** The textbook line: nine stages, each proved by files, never by a status someone typed. */

export const STAGES = [
  "source",
  "edition",
  "outline",
  "transcribe",
  "verify",
  "lessons",
  "study",
  "materials",
  "live",
] as const
export type Stage = (typeof STAGES)[number]

export type Facts = {
  pdf: boolean
  book: boolean
  structure: boolean
  /** The published text is a vision transcription that passes the twin gate. */
  twin: boolean
  /** Every page was read twice, not a sample. */
  full: boolean
  pages: number
  /** Pages transcribed so far, staged or landed. */
  pagesDone: number
  lessons: number
  lessonsCut: number
  packs: number
  /** Chapter and book summaries are written and match the lessons' own. */
  digests: boolean
  /** Lessons with approved materials. */
  materials: number
  /** Lessons whose materials were found and wait for a person. */
  materialsWaiting: number
  /** The CDN held this text at the last `pnpm twins --cdn`; null when never checked. */
  live: boolean | null
}

/** Whether each stage is done. A later stage may be done while an earlier one is not (an older twin). */
export function stagesOf(f: Facts): Record<Stage, boolean> {
  const all = (n: number) => f.lessons > 0 && n >= f.lessons
  return {
    source: f.pdf,
    edition: f.book,
    outline: f.structure,
    transcribe: f.twin || (f.pages > 0 && f.pagesDone >= f.pages),
    verify: f.twin && f.full,
    lessons: f.twin && all(f.lessonsCut),
    study: f.twin && all(f.packs) && f.digests,
    materials: all(f.materials),
    live: f.twin && f.live === true,
  }
}

/** The first stage still open, or null when the book is finished. */
export const nextStage = (done: Record<Stage, boolean>): Stage | null => STAGES.find((s) => !done[s]) ?? null

export type Waiting = {
  kind: "edition" | "book" | "pages" | "lesson" | "materials"
  id: string
  /** What a person has to look at, in one sentence. */
  text: string
  pages?: number[]
}
