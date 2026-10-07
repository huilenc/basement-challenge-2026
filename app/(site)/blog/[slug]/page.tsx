import type { Metadata } from "next";
import Link from "next/link";
import { clsx } from "clsx";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import { blurPreview } from "@/lib/sanity/blurPreview";
import { sanityFetch } from "@/lib/sanity/fetch";
import { shareImage } from "@/lib/sanity/image";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { FEED, getSiteUrl, previewLocale } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { formatDate } from "@/lib/formatDate";
import { withLineBreaks } from "@/lib/lineBreaks";
import {
  POST_LABELS_QUERY,
  POST_QUERY,
  POST_SLUGS_QUERY,
} from "@/lib/sanity/queries";
import { PostBody } from "@/components/blog/PostBody";
import { PostPagination } from "@/components/blog/PostPagination";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Container } from "@/components/ui/Container";
import { SanityImage } from "@/components/ui/SanityImage";
import { SiteLink } from "@/components/ui/SiteLink";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";

// The post reads its neighbours and related posts, and resolves authors and categories.
function getPost(slug: string) {
  return sanityFetch(POST_QUERY, {
    params: { slug },
    tags: ["post", "author", "category"],
  });
}

export async function generateStaticParams() {
  const slugs = await sanityFetch(POST_SLUGS_QUERY, { tags: ["post"] });
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const settings = await getSiteSettings();
  const title = withLineBreaks(post.title).replace(/\n/g, " ");

  // A post without an excerpt is described by the site's own description.
  const description = post.excerpt || settings?.description || undefined;

  return {
    title,
    description,
    // The preview a link shows when shared: the post's own cover.
    alternates: { canonical: `/blog/${slug}`, types: FEED },
    openGraph: {
      type: "article",
      url: `/blog/${slug}`,
      siteName: settings?.name ?? undefined,
      locale: previewLocale(settings?.language),
      title,
      description,
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      authors: post.authors?.map((author) => author.name),
      tags: post.categories?.map((category) => category.title),
      images: [shareImage(post.coverImage)],
    },
  };
}

export default async function PostPage({
  params
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const [post, labels, settings] = await Promise.all([
    getPost(slug),
    sanityFetch(POST_LABELS_QUERY, { tags: ["blogPage"] }),
    getSiteSettings(),
  ]);
  const locale = settings?.language;
  const url = await getSiteUrl();

  if (!post) notFound();

  const [lead, ...intro] = post.intro ?? [];

  return (
    <article className="pt-11 pb-10 md:pt-27 md:pb-27">
      <ReadingProgress />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: withLineBreaks(post.title).replace(/\n/g, " "),
          description: post.excerpt,
          image: [shareImage(post.coverImage).url],
          datePublished: post.publishedAt,
          dateModified: post._updatedAt,
          inLanguage: locale,
          author: post.authors?.map((author) => ({ "@type": "Person", name: author.name })),
          articleSection: post.categories?.map((category) => category.title),
          publisher: { "@type": "Organization", name: settings?.name, url },
          mainEntityOfPage: `${url}/blog/${post.slug}`,
        }}
      />

      <Container>
        {labels?.backLabel && (
          <div className="border-b border-basement-grey pb-2 font-mono text-label uppercase">
            <Link
              href="/blog"
              className="group transition-colors duration-200 hover:text-accent"
            >
              <ArrowIcon direction="left" className="mr-2 inline-block -translate-y-px transition-transform duration-200 group-hover:-translate-x-1 group-focus-visible:-translate-x-1" />
              {labels.backLabel}
            </Link>
          </div>
        )}

        <header className="mt-3 md:mt-15 lg:grid lg:grid-cols-[51.17%_minmax(0,40.31%)]">
          <h1 className="text-display-sm whitespace-pre-line md:text-h1">
            {withLineBreaks(post.title)}
          </h1>

          {lead && (
            <div className="mt-25.25 md:mt-12 lg:mt-0">
              <Text variant="lead">
                <PortableText value={[lead]} components={introComponents} />
              </Text>
              {intro.length > 0 && (
                <div className="mt-2 flex flex-col gap-2 text-small md:mt-6 md:gap-6 md:text-body">
                  <PortableText value={intro} components={introComponents} />
                </div>
              )}
            </div>
          )}
        </header>

        {/* The gap above the date belongs to the intro. A post without one closes it up. */}
        <div className={clsx("flex items-center justify-between gap-4 lg:ml-[51.26%]", lead ? "mt-12 lg:mt-36" : "mt-8 lg:mt-12")}>
          <p className="flex flex-wrap items-center gap-2 text-caption font-semibold whitespace-nowrap">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
            {post.authors && post.authors.length > 0 && (
              <>
                <span aria-hidden className="size-1 rounded-[1px] bg-basement-grey" />
                <span>{post.authors.map((author) => author.name).join(", ")}</span>
              </>
            )}
          </p>

          {post.categories && post.categories.length > 0 && (
            <ul className="hidden gap-1 md:flex">
              {post.categories.map((category) => (
                <li key={category._id}>
                  <Tag>{category.title}</Tag>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative mt-6 aspect-366/126 overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:border after:border-white/18 md:aspect-1372/472">
          <SanityImage
            image={post.coverImage}
            preview={await blurPreview(post.coverImage)}
            fill
            preload
            sizes="(min-width: 1436px) 1372px, calc(100vw - 24px)"
            className="object-cover"
          />
        </div>

        <div className="mx-auto mt-10 max-w-226 md:mt-36">
          {post.body && <PostBody body={post.body} />}

          <div className="mt-12 md:mt-20">
            <PostPagination
              previous={post.previous}
              next={post.next}
              previousLabel={labels?.previousLabel ?? null}
              nextLabel={labels?.nextLabel ?? null}
            />
          </div>
        </div>
      </Container>

      <div className="mt-20 md:mt-47.5">
        <RelatedPosts
          heading={labels?.relatedHeading ?? null}
          posts={post.related}
          ctaLabel={labels?.postCtaLabel ?? null}
          locale={locale}
        />
      </div>
    </article>
  );
}

// The intro only holds plain paragraphs with links. Each wrapper sets the type size.
const introComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
  },
  marks: {
    link: ({ value, children }: { value?: { href?: string }; children?: React.ReactNode }) => (
      <SiteLink
        href={value?.href ?? "#"}
        className="underline underline-offset-2 transition-colors duration-200 hover:text-accent"
      >
        {children}
      </SiteLink>
    ),
  },
};
