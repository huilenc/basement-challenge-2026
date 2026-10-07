import { getSiteSettings } from "@/lib/sanity/siteSettings";

/**
 * Public address of the site, without a trailing slash. It comes from Site
 * settings, and falls back to the address Vercel deploys to, then to localhost.
 */
export async function getSiteUrl() {
  const settings = await getSiteSettings();
  const fallback = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

  return (settings?.url ?? fallback).replace(/\/+$/, "");
}

// A page that sets its own address replaces the whole `alternates` object of
// the layout, so the feed has to be named again next to it.
export const FEED = { "application/rss+xml": "/feed.xml" };

/**
 * A title or excerpt as one line of plain text: editors' line breaks,
 * which Sanity stores as special characters, become spaces.
 */
export function oneLine(text: string | null | undefined) {
  return (text ?? "").replace(/\s+/g, " ").trim();
}

/**
 * The site's language as link previews expect it: Open Graph writes the
 * region with an underscore ("en_US") where HTML uses a hyphen ("en-US").
 */
export function previewLocale(language: string | null | undefined) {
  return language?.replace("-", "_");
}
