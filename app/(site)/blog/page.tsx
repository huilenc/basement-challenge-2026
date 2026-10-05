import { client } from "@/lib/sanity/client";
import {
  BLOG_PAGE_QUERY,
  CATEGORIES_QUERY,
  POSTS_QUERY,
} from "@/lib/sanity/queries";
import { BlogHero } from "@/components/blog/BlogHero";
import { FeaturedPost } from "@/components/blog/FeaturedPost";
import { PostsSection } from "@/components/blog/PostsSection";

export default async function BlogPage() {
  const [blogPage, categories] = await Promise.all([
    client.fetch(BLOG_PAGE_QUERY),
    client.fetch(CATEGORIES_QUERY),
  ]);

  // Every post but the featured one. The category filter runs in the browser.
  const posts = await client.fetch(POSTS_QUERY, {
    excludeId: blogPage?.featuredPost?._id ?? null,
    categoryId: null,
  });

  if (!blogPage) return null;

  return (
    <>
      {blogPage.heading && (
        <BlogHero heading={blogPage.heading}>
          {blogPage.featuredPost && (
            <FeaturedPost
              post={blogPage.featuredPost}
              ctaLabel={blogPage.featuredCtaLabel}
            />
          )}
        </BlogHero>
      )}

      {blogPage.postsPerPage && (
        <PostsSection
          heading={blogPage.postsHeading}
          posts={posts}
          categories={categories}
          pageSize={blogPage.postsPerPage}
          labels={{
            filters: blogPage.filtersLabel,
            allPosts: blogPage.allPostsLabel,
            postCta: blogPage.postCtaLabel,
            loadMore: blogPage.loadMoreLabel,
          }}
        />
      )}
    </>
  );
}
