// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

/** Which links may be offered to a student, and the one spelling each link has. Pure: no network. */

export type Candidate = {
  kind: "video" | "audio" | "article" | "book"
  title: string
  url: string
  source: string
  lang: string
  license?: string
  why: string
}

/** File lockers, link shorteners, chat groups and shops: what is behind them cannot be checked, or is not free. */
const BARRED =
  /(^|\.)(bit\.ly|tinyurl\.com|t\.me|telegram\.me|wa\.me|mediafire\.com|mega\.nz|4shared\.com|scribd\.com|drive\.google\.com|docs\.google\.com|facebook\.com|tiktok\.com|instagram\.com|amazon\.[a-z.]+|libgen\.[a-z]+|z-lib\.[a-z]+|moalimee\.com)$/i
/** Free textbooks and reference books come only from places that publish them under an open licence. */
const BOOK_HOSTS = /(^|\.)(openstax\.org|wikibooks\.org|libretexts\.org|ck12\.org|archive\.org|wikisource\.org|khanacademy\.org)$/i

/** The one address of a page: YouTube links become watch?v=, tracking parameters and fragments go. Null when it is no address. */
export function canonical(raw: string): string | null {
  let u: URL
  try {
    u = new URL(raw)
  } catch {
    return null
  }
  if (u.protocol !== "https:" || u.username || u.port) return null
  const id = youtubeId(u)
  if (id) return `https://www.youtube.com/watch?v=${id}`
  u.hash = ""
  for (const k of [...u.searchParams.keys()]) if (/^(utm_|fbclid|gclid|si$|ref$)/.test(k)) u.searchParams.delete(k)
  return u.toString()
}

export function youtubeId(u: URL): string | null {
  const host = u.hostname.replace(/^(www|m)\./, "")
  const id =
    host === "youtu.be"
      ? u.pathname.slice(1)
      : host === "youtube.com"
        ? (u.searchParams.get("v") ?? /^\/(?:shorts|live|embed)\/([^/]+)/.exec(u.pathname)?.[1])
        : null
  return id && /^[\w-]{11}$/.test(id) ? id : null
}

/** Why a link may not be offered, or null. `url` is already canonical. */
export function linkProblem(c: Pick<Candidate, "kind">, url: string): string | null {
  const u = new URL(url)
  if (BARRED.test(u.hostname)) return `${u.hostname} is not a source we link to`
  if (/(^|\.)youtube\.com$/.test(u.hostname) && !youtubeId(u)) return "a channel or a playlist, not one video"
  if (c.kind === "book" && !BOOK_HOSTS.test(u.hostname)) return `${u.hostname} does not publish open books`
  return null
}

/** What a status says about a link: gone for good, or only refused or down today (a block proves nothing). */
export const isGone = (status: number, video: boolean): boolean => status === 404 || status === 410 || (video && status === 400)

/** A weekly run that finds this many links gone at once has met a block or an outage, not dead links. */
export const suspicious = (gone: number, total: number): boolean => gone > 3 && gone > total * 0.2

/** At most this many of a kind, so a lesson offers a choice and not a search page. */
export const LIMIT: Record<Candidate["kind"], number> = { video: 3, article: 2, audio: 1, book: 1 }

/** Canonical links, each once, barred ones out, at most the limit of each kind, in the order given (best first). */
export function select<T extends Candidate>(all: T[]): { kept: T[]; dropped: { url: string; why: string }[] } {
  const kept: T[] = []
  const dropped: { url: string; why: string }[] = []
  for (const c of all) {
    const url = canonical(c.url)
    const why = !url
      ? "not a plain https address"
      : (linkProblem(c, url) ??
        (kept.some((k) => k.url === url)
          ? "the same link twice"
          : kept.filter((k) => k.kind === c.kind).length >= LIMIT[c.kind]
            ? `more than ${LIMIT[c.kind]} of this kind`
            : null))
    if (why) dropped.push({ url: c.url, why })
    else kept.push({ ...c, url: url! })
  }
  return { kept, dropped }
}
