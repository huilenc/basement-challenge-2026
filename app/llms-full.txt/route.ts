import { sanityFetch } from "@/lib/sanity/fetch";
import { POSTS_INDEX_QUERY } from "@/lib/sanity/queries";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { getSiteUrl, oneLine } from "@/lib/site";

// Built ahead of time and refreshed with the content, like the pages.
export const dynamic = "force-static";

/**
 * `/llms-full.txt`: every post as plain text in one file, so an agent can
 * read the whole blog in a single request without parsing any HTML.
 */
export async function GET() {
  const [settings, url, posts] = await Promise.all([
    getSiteSettings(),
    getSiteUrl(),
    sanityFetch(POSTS_INDEX_QUERY, { tags: ["post", "author", "category"] }),
  ]);

  const sections = posts.map((post) =>
    [
      `## ${oneLine(post.title)}`,
      "",
      `URL: ${url}/blog/${post.slug}`,
      `Published: ${post.publishedAt.slice(0, 10)}`,
      post.authors?.length ? `Authors: ${post.authors.join(", ")}` : null,
      post.categories?.length ? `Categories: ${post.categories.join(", ")}` : null,
      "",
      post.excerpt ? oneLine(post.excerpt) : null,
      post.excerpt ? "" : null,
      post.intro || null,
      post.intro ? "" : null,
      post.body || null,
    ]
      .filter((line) => line !== null)
      .join("\n")
      .trim(),
  );

  const text = [
    `# ${settings?.name ?? settings?.title ?? "Blog"}`,
    "",
    settings?.description ? `> ${oneLine(settings.description)}` : "",
    "",
    sections.join("\n\n---\n\n"),
    "",
  ].join("\n");

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
