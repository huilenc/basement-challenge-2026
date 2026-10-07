import type { MetadataRoute } from "next";
import { sanityFetch } from "@/lib/sanity/fetch";
import { POSTS_INDEX_QUERY } from "@/lib/sanity/queries";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [url, posts] = await Promise.all([
    getSiteUrl(),
    sanityFetch(POSTS_INDEX_QUERY, { tags: ["post", "author", "category"] }),
  ]);

  // The blog page changes whenever its newest post does.
  const newest = posts.reduce<string | undefined>(
    (latest, post) => (!latest || post._updatedAt > latest ? post._updatedAt : latest),
    undefined,
  );

  return [
    { url: `${url}/blog`, lastModified: newest, changeFrequency: "weekly", priority: 1 },
    ...posts.map((post) => ({
      url: `${url}/blog/${post.slug}`,
      lastModified: post._updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
