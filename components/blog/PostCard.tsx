import Link from "next/link";
import { clsx } from "clsx";
import { POSTS_QUERY_RESULT } from "@/sanity.types";
import { formatDate } from "@/lib/formatDate";
import { withLineBreaks } from "@/lib/lineBreaks";
import { SanityImage } from "@/components/ui/SanityImage";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { CardCta } from "@/components/ui/CardCta";
import { GlassCard } from "../ui/GlassCard";

export type Post = POSTS_QUERY_RESULT[number];

type PostCardProps = {
  post: Post;
  /**
   * `always` for cards in the first row at every grid width, `wide` for the
   * card that is in the first row only when the grid has three columns.
   */
  image: "always" | "wide" | "none";
  ctaLabel: string | null;
  /** Language code from Site settings, for the date. */
  locale?: string | null;
  /** Surface the card sits on. It picks the border and the button colors. */
  tone?: "light" | "dark";
  /** Heading level of the title, so the card fits the page outline around it. */
  headingLevel?: "h2" | "h3";
};

const tones = {
  light: {
    // Read from the theme, so the card follows a section that changes theme.
    card: "border-(--card-edge) border-x-(--card-edge-x) shadow-card",
    button: "secondary-light",
  },
  dark: {
    card: "border-t-white/[0.125] border-r-white/[0.18] border-b-white/[0.15] border-l-white/[0.22]",
    button: "secondary-orange",
  },
} as const;

/**
 * A post in the blog grid. The title is the link, stretched over the card
 * so the whole surface is clickable. Line breaks in the title come from Sanity.
 */
export function PostCard({
  post,
  image,
  ctaLabel,
  locale,
  tone = "light",
  headingLevel = "h3"
}: PostCardProps) {
  return (
    <GlassCard
      tone={tone}
      className={clsx(
        "flex h-full flex-col rounded-2xl border bg-surface bg-clip-padding p-3.75 md:p-5.75",
        tones[tone].card,
        image === "always" && "md:min-h-100",
        image === "wide" && "md:max-lg:min-h-62.5 lg:min-h-100",
        image === "none" && "md:min-h-62.5",
      )}
    >
      {image !== "none" && (
        <div
          className={clsx(
            "relative mb-4 h-27.5 shrink-0 overflow-hidden rounded-md md:mb-6 md:h-34.25",
            image === "wide" && "sm:max-lg:hidden",
          )}
        >
          <SanityImage
            image={post.coverImage}
            fill
            sizes="(min-width: 1024px) 388px, (min-width: 640px) 50vw, calc(100vw - 56px)"
            className="object-cover"
          />
        </div>
      )}

      <Text as="time" variant="caption" dateTime={post.publishedAt} className="block text-muted">
        {formatDate(post.publishedAt, locale)}
      </Text>

      <Text as={headingLevel} variant="h2" className="mt-2 md:mt-4">
        <Link href={`/blog/${post.slug}`} className="whitespace-pre-line outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-fg">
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

      {ctaLabel && (
        <CardCta label={ctaLabel} variant={tones[tone].button} className="mt-8 self-start md:mt-auto" />
      )}
    </GlassCard>
  );
}
