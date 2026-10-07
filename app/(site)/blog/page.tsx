import type { Metadata } from "next";
import { sanityFetch } from "@/lib/sanity/fetch";
import { shareImage } from "@/lib/sanity/image";
import { FEED, getSiteUrl, previewLocale } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import {
  BLOG_PAGE_QUERY,
  CATEGORIES_QUERY,
  POSTS_QUERY,
} from "@/lib/sanity/queries";
import { BlogHero } from "@/components/blog/BlogHero";
import { FeaturedPost } from "@/components/blog/FeaturedPost";
import { PostsSection } from "@/components/blog/PostsSection";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const image = settings?.shareImage?.asset ? shareImage(settings.shareImage) : undefined;

  return {
    // The one address search engines should keep, whatever filter is in the query.
    alternates: { canonical: "/blog", types: FEED },
    openGraph: {
      type: "website",
      url: "/blog",
      siteName: settings?.name ?? undefined,
      locale: previewLocale(settings?.language),
      title: settings?.title ?? undefined,
      description: settings?.description ?? undefined,
      images: image ? [image] : undefined,
    },
  };
}

export default async function BlogPage() {
  const [blogPage, categories, settings] = await Promise.all([
    sanityFetch(BLOG_PAGE_QUERY, { tags: ["blogPage", "post", "category"] }),
    sanityFetch(CATEGORIES_QUERY, { tags: ["category"] }),
    getSiteSettings(),
  ]);
  const url = await getSiteUrl();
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
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: settings?.title,
          description: settings?.description,
          url: `${url}/blog`,
          inLanguage: settings?.language,
          publisher: { "@type": "Organization", name: settings?.name, url },
        }}
      />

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
