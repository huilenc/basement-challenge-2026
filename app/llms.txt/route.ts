import { sanityFetch } from "@/lib/sanity/fetch";
import { POSTS_INDEX_QUERY } from "@/lib/sanity/queries";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { getSiteUrl, oneLine } from "@/lib/site";

// Built ahead of time and refreshed with the content, like the pages.
export const dynamic = "force-static";

/**
 * `/llms.txt`: a plain-text map of the blog for language models and agents,
 * following the llmstxt.org convention. A title, a summary, and one link per
 * post with its description.
 */
export async function GET() {
  const [settings, url, posts] = await Promise.all([
    getSiteSettings(),
    getSiteUrl(),
    sanityFetch(POSTS_INDEX_QUERY, { tags: ["post", "author", "category"] }),
  ]);

  const lines = [
    `# ${settings?.name ?? settings?.title ?? "Blog"}`,
    "",
    settings?.description ? `> ${oneLine(settings.description)}` : null,
    settings?.description ? "" : null,
    "## Posts",
    "",
    ...posts.map((post) => {
      const summary = oneLine(post.excerpt);
      return `- [${oneLine(post.title)}](${url}/blog/${post.slug})${summary ? `: ${summary}` : ""}`;
    }),
    "",
    "## More",
    "",
    `- [Full text of every post](${url}/llms-full.txt)`,
    `- [Feed](${url}/feed.xml)`,
    `- [Sitemap](${url}/sitemap.xml)`,
    "",
  ].filter((line) => line !== null);

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
