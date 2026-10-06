import type { QueryParams } from "next-sanity";
import { client } from "@/lib/sanity/client";

/**
 * Cache tags, one per document type. The Sanity webhook sends the type of
 * the document that changed, and `/api/revalidate` refreshes that tag.
 */
export const CONTENT_TAGS = [
  "post",
  "category",
  "author",
  "blogPage",
  "siteSettings",
] as const;

export type ContentTag = (typeof CONTENT_TAGS)[number];

// Safety net for when the webhook is missing or fails: content is never
// older than this, even without an on-demand refresh.
const FALLBACK_REVALIDATE_SECONDS = 60;

/**
 * Fetches from Sanity through Next's data cache. `tags` lists every
 * document type the query reads, so a change to any of them refreshes it.
 */
export function sanityFetch<const Query extends string>(
  query: Query,
  { params = {}, tags }: { params?: QueryParams; tags: ContentTag[] },
) {
  return client.fetch(query, params, {
    next: { revalidate: FALLBACK_REVALIDATE_SECONDS, tags },
  });
}
