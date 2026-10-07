import Link from "next/link";
import { BLOG_PAGE_QUERY_RESULT } from "@/sanity.types";
import { formatDate } from "@/lib/formatDate";
import { withLineBreaks } from "@/lib/lineBreaks";
import { blurPreview } from "@/lib/sanity/blurPreview";
import { SanityImage } from "@/components/ui/SanityImage";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { CardCta } from "@/components/ui/CardCta";
import { GlassCard } from "../ui/GlassCard";

type Post = NonNullable<NonNullable<BLOG_PAGE_QUERY_RESULT>["featuredPost"]>;

type FeaturedPostProps = {
  post: Post;
  ctaLabel: string | null;
  /** Language code from Site settings, for the date. */
  locale?: string | null;
};

/**
 * The highlighted post in the blog hero. The title is the link,
 * stretched over the card so the whole surface is clickable.
 */
export async function FeaturedPost({
  post,
  ctaLabel,
  locale
}: FeaturedPostProps) {
  return (
    <GlassCard tone="dark" className="mx-auto flex w-full max-w-225.5 flex-col gap-4 rounded-xl border border-t-white/12.5 border-r-white/18 border-b-white/15 border-l-white/22 bg-surface bg-clip-padding p-3.75 md:min-h-98.5 md:flex-row md:gap-12 md:pr-11.75">
      <div className="relative h-27.5 shrink-0 overflow-hidden rounded-md md:h-auto md:flex-1">
        <SanityImage
          image={post.coverImage}
          preview={await blurPreview(post.coverImage)}
          fill
          sizes="(min-width: 768px) 483px, calc(100vw - 56px)"
          preload
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col md:w-76.75 md:flex-none md:justify-center">
        <Text as="time" variant="caption" dateTime={post.publishedAt} className="block text-muted">
          {formatDate(post.publishedAt, locale)}
        </Text>

        <Text as="h2" variant="h1" className="mt-2 md:mt-4">
          <Link href={`/blog/${post.slug}`} className="whitespace-pre-line outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-fg">
            {withLineBreaks(post.title)}
          </Link>
        </Text>

        {post.categories && post.categories.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-1 md:mt-4">
            {post.categories.map((category) => (
              <li key={category.slug}>
                <Tag>{category.title}</Tag>
              </li>
            ))}
          </ul>
        )}

        {post.excerpt && (
          <Text className="mt-2 text-small text-muted md:mt-4 md:text-body">
            {post.excerpt}
          </Text>
        )}

        {ctaLabel && (
          <CardCta label={ctaLabel} variant="secondary-orange" className="mt-6 self-start max-md:px-1.5 max-md:py-0.75" />
        )}
      </div>
    </GlassCard>
  );
}
