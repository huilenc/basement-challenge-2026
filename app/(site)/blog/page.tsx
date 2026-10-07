import { sanityFetch } from "@/lib/sanity/fetch";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import {
  BLOG_PAGE_QUERY,
  CATEGORIES_QUERY,
  POSTS_QUERY,
} from "@/lib/sanity/queries";
import { BlogHero } from "@/components/blog/BlogHero";
import { FeaturedPost } from "@/components/blog/FeaturedPost";
import { PostsSection } from "@/components/blog/PostsSection";

export default async function BlogPage() {
  const [blogPage, categories, settings] = await Promise.all([
    sanityFetch(BLOG_PAGE_QUERY, { tags: ["blogPage", "post", "category"] }),
    sanityFetch(CATEGORIES_QUERY, { tags: ["category"] }),
    getSiteSettings(),
  ]);
  const locale = settings?.language;

  // Every post but the featured one. The category filter runs in the browser.
  const posts = await sanityFetch(POSTS_QUERY, {
    params: {
      excludeSlug: blogPage?.featuredPost?.slug ?? null,
      categoryId: null,
    },
    tags: ["post", "category"],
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
              locale={locale}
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
          locale={locale}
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
