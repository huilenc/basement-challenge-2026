import { client } from "@/lib/sanity/client";
import {
  BLOG_PAGE_QUERY,
  CATEGORIES_QUERY,
  POSTS_QUERY,
} from "@/lib/sanity/queries";
import { BlogHero } from "@/components/blog/BlogHero";
import { FeaturedPost } from "@/components/blog/FeaturedPost";
import { Text } from "@/components/ui/Text";

export default async function BlogPage() {
  const [blogPage, categories] = await Promise.all([
    client.fetch(BLOG_PAGE_QUERY),
    client.fetch(CATEGORIES_QUERY),
  ]);

  const posts = await client.fetch(POSTS_QUERY, {
    excludeId: blogPage?.featuredPost?._id ?? null,
    categoryId: null,
  });

  return (
    <>
      {blogPage?.heading && (
        <BlogHero heading={blogPage.heading}>
          {blogPage.featuredPost && (
            <FeaturedPost
              post={blogPage.featuredPost}
              ctaLabel={blogPage.featuredCtaLabel}
            />
          )}
        </BlogHero>
      )}

      <div className="mx-auto w-full max-w-343 px-4 py-16 md:px-8">

      <Text variant="label" className="mt-16 block text-muted">
        Categories
      </Text>
      <Text variant="label" className="uppercase">
        {categories.map((category) => category.title).join(", ")}
      </Text>

      <ul className="mt-4 flex flex-col gap-4">
        {posts.map((post) => (
          <li key={post._id}>
            <Text variant="body-semibold">{post.title}</Text>
            <Text variant="caption" className="text-muted">
              {post.publishedAt}
            </Text>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}
