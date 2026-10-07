import { sanityFetch } from "@/lib/sanity/fetch";
import { POSTS_INDEX_QUERY } from "@/lib/sanity/queries";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { getSiteUrl, oneLine } from "@/lib/site";

// Built ahead of time and refreshed with the content, like the pages.
export const dynamic = "force-static";

const escapeXml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * `/feed.xml`: the blog as an RSS feed, for readers and for any program
 * that follows new posts.
 */
export async function GET() {
  const [settings, url, posts] = await Promise.all([
    getSiteSettings(),
    getSiteUrl(),
    sanityFetch(POSTS_INDEX_QUERY, { tags: ["post", "author", "category"] }),
  ]);

  const items = posts
    .map((post) => {
      const link = `${url}/blog/${post.slug}`;
      return [
        "    <item>",
        `      <title>${escapeXml(oneLine(post.title))}</title>`,
        `      <link>${link}</link>`,
        `      <guid>${link}</guid>`,
        `      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>`,
        post.excerpt ? `      <description>${escapeXml(oneLine(post.excerpt))}</description>` : null,
        ...(post.categories ?? []).map((category) => `      <category>${escapeXml(category)}</category>`),
        "    </item>",
      ]
        .filter((line) => line !== null)
        .join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(settings?.title ?? settings?.name ?? "Blog")}</title>`,
    `    <link>${url}/blog</link>`,
    `    <description>${escapeXml(oneLine(settings?.description))}</description>`,
    `    <language>${escapeXml(settings?.language ?? "en")}</language>`,
    `    <atom:link href="${url}/feed.xml" rel="self" type="application/rss+xml" />`,
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
