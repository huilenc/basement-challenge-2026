import Link from "next/link";
import { clsx } from "clsx";
import { POSTS_QUERY_RESULT } from "@/sanity.types";
import { formatDate } from "@/lib/formatDate";
import { withLineBreaks } from "@/lib/lineBreaks";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { SanityImage } from "@/components/ui/SanityImage";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";

export type Post = POSTS_QUERY_RESULT[number];

type PostCardProps = {
  post: Post;
  /**
   * `always` for cards in the first row at every grid width, `wide` for the
   * card that is in the first row only when the grid has three columns.
   */
  image: "always" | "wide" | "none";
  ctaLabel: string | null;
};

/**
 * A post in the blog grid. The title is the link, stretched over the card
 * so the whole surface is clickable. Line breaks in the title come from Sanity.
 */
export function PostCard({
  post,
  image,
  ctaLabel
}: PostCardProps) {
  return (
    <article
      className={clsx(
        "relative flex h-full flex-col rounded-2xl border border-white/50 border-x-white/85 bg-surface bg-clip-padding p-3.75 shadow-card md:p-5.75",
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
        {formatDate(post.publishedAt)}
      </Text>

      <Text as="h3" variant="h2" className="mt-2 md:mt-4">
        <Link href={`/blog/${post.slug}`} className="whitespace-pre-line after:absolute after:inset-0">
          {withLineBreaks(post.title)}
        </Link>
      </Text>

      {post.categories && post.categories.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1 md:mt-4">
          {post.categories.map((category) => (
            <li key={category._id}>
              <Tag>{category.title}</Tag>
            </li>
          ))}
        </ul>
      )}

      {ctaLabel && (
        <span aria-hidden className={buttonStyles("secondary-light", "mt-8 self-start md:mt-auto")}>
          {ctaLabel}
        </span>
      )}
    </article>
  );
}
