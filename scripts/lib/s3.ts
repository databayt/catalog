// Copyright (c) 2025-present databayt
// Licensed under MIT -- see LICENSE for details

import { CloudFrontClient, CreateInvalidationCommand } from "@aws-sdk/client-cloudfront"
import { HeadObjectCommand, ListObjectsV2Command, S3Client } from "@aws-sdk/client-s3"
import { createHash } from "node:crypto"
import { gzipSync } from "node:zlib"

/** The CDN origin. Private; read through CloudFront at cdn.databayt.org. */
export const BUCKET = process.env.CATALOG_BUCKET ?? "databayt-cdn"
export const REGION = process.env.AWS_REGION ?? "us-east-1"
export const CDN = process.env.CATALOG_CDN ?? "https://cdn.databayt.org"
export const DISTRIBUTION = process.env.CATALOG_DISTRIBUTION_ID ?? "E3PHDXTDSBCQSJ"

export const s3 = new S3Client({ region: REGION })

export const CONTENT_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  svg: "image/svg+xml",
  json: "application/json; charset=utf-8",
  md: "text/markdown; charset=utf-8",
}
export const contentType = (key: string) =>
  CONTENT_TYPES[key.split(".").pop()!.toLowerCase()] ?? "application/octet-stream"

/**
 * How long a copy lives. The edge keeps everything for a week, because every publish clears it.
 * A browser cannot be cleared, so it asks again after five minutes (text) or a day (binaries):
 * a replaced book reaches everyone within a day. Nothing under `catalog/` is `immutable`, since
 * a book keeps its address when its edition changes.
 */
export const CACHE_TEXT = "public, max-age=300, s-maxage=604800, stale-while-revalidate=86400"
export const CACHE_BINARY = "public, max-age=86400, s-maxage=604800"

const md5 = (b: Buffer) => createHash("md5").update(b).digest("hex")

/**
 * A text file as it is stored: gzipped here, because CloudFront does not compress
 * `text/markdown`. The ETag is then the hash of the gzip, so the hash of the text itself
 * travels as metadata (`x-amz-meta-md5`).
 */
export function storedText(raw: Buffer) {
  const body = gzipSync(raw, { level: 9 })
  return { body, md5: md5(raw), etag: md5(body) }
}

/**
 * How a live text object compares with the repo's file:
 *   same     the same text, stored the current way
 *   plain    the same text, stored uncompressed with the old headers
 *   differs  other text
 * Two zlib builds can gzip one text to different bytes, so a foreign ETag alone proves nothing:
 * `remoteMd5` (a HEAD) settles it, and is asked for only then.
 */
export async function compareText(
  raw: Buffer,
  etag: string,
  remoteMd5: () => Promise<string | undefined>
): Promise<"same" | "plain" | "differs"> {
  const s = storedText(raw)
  if (etag === s.etag) return "same"
  if (etag === s.md5) return "plain"
  return (await remoteMd5()) === s.md5 ? "same" : "differs"
}

/** The hash of the original text, from the object's metadata. */
export const textMd5 = async (key: string): Promise<string | undefined> =>
  (await s3.send(new HeadObjectCommand({ Bucket: BUCKET, Key: key }))).Metadata?.md5

/**
 * Objects written before this instant predate the catalog repo: other apps
 * wrote them and may still read their old shape (hogwarts reads structure.json
 * and textbook.md at these keys until it cuts over). The catalog updates its
 * own objects freely; replacing a foreign one takes an explicit --overwrite.
 *
 * Rewriting an object resets its date, so nothing may rewrite a foreign TEXT key just to change
 * its headers: the next publish would take it for the catalog's own. (Binaries are pinned by
 * `assets.lock.json` instead; their date decides nothing.)
 */
export const CATALOG_EPOCH = new Date("2026-09-27T05:30:00Z")

/** Every object under a prefix: key -> { size, etag, foreign }. */
export async function listPrefix(prefix: string) {
  const out = new Map<string, { size: number; etag: string; foreign: boolean }>()
  let token: string | undefined
  do {
    const r = await s3.send(
      new ListObjectsV2Command({ Bucket: BUCKET, Prefix: prefix, ContinuationToken: token })
    )
    for (const o of r.Contents ?? [])
      out.set(o.Key!, {
        size: o.Size ?? 0,
        etag: (o.ETag ?? "").replaceAll('"', ""),
        foreign: (o.LastModified ?? new Date(0)) < CATALOG_EPOCH,
      })
    token = r.IsTruncated ? r.NextContinuationToken : undefined
  } while (token)
  return out
}

/** Run `fn` over `items` with at most `n` in flight. */
export async function pool<T>(items: T[], n: number, fn: (x: T) => Promise<void>) {
  let i = 0
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (i < items.length) await fn(items[i++]!)
    })
  )
}

/**
 * Invalidate the edge for a set of keys. Collapsed to subject-level wildcards (or the
 * file itself above subject level), and to `/catalog/*` past 300 paths.
 *
 * Every replaced object needs this: the edge keeps a copy for a week, so without it a new
 * upload keeps serving the old bytes and the fix only looks done.
 */
export async function invalidate(keys: string[]): Promise<string | undefined> {
  const paths = new Set<string>()
  for (const key of keys) {
    const parts = key.split("/")
    paths.add(parts.length > 5 ? `/${parts.slice(0, 4).join("/")}/*` : `/${key}`)
  }
  if (!paths.size) return
  const list = paths.size > 300 ? ["/catalog/*"] : [...paths]
  const cf = new CloudFrontClient({ region: REGION })
  const r = await cf.send(
    new CreateInvalidationCommand({
      DistributionId: DISTRIBUTION,
      InvalidationBatch: {
        CallerReference: `catalog-${Date.now()}`,
        Paths: { Quantity: list.length, Items: list },
      },
    })
  )
  console.log(`invalidation ${r.Invalidation?.Id}: ${list.length} path(s)`)
  return r.Invalidation?.Id
}
