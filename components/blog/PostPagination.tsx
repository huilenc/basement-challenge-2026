import Link from "next/link";
import { clsx } from "clsx";
import { POST_QUERY_RESULT } from "@/sanity.types";
import { withLineBreaks } from "@/lib/lineBreaks";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { buttonStyles } from "@/components/ui/buttonStyles";

type Post = NonNullable<POST_QUERY_RESULT>;

type PostPaginationProps = {
  previous: Post["previous"];
  next: Post["next"];
  previousLabel: string | null;
  nextLabel: string | null;
};

// Room for the arrow, which opens while its link is hovered or focused,
// the same way the arrow of a card's button does.
const ARROW_SLOT =
  "flex w-0 overflow-hidden opacity-0 transition-[width,opacity] duration-300 group-hover:w-4 group-hover:opacity-100 group-focus-visible:w-4 group-focus-visible:opacity-100";

/**
 * Links to the neighbouring posts. The post titles show from `md` up;
 * on phones they stay available to screen readers.
 */
export function PostPagination({
  previous,
  next,
  previousLabel,
  nextLabel
}: PostPaginationProps) {
  if (!previous && !next) return null;

  return (
    <nav className="flex items-center justify-between gap-4 font-mono text-label uppercase">
      {previous && previousLabel && (
        <Link
          href={`/blog/${previous.slug}`}
          rel="prev"
          className="group flex items-center gap-4"
        >
          <span className={buttonStyles("secondary-grey")}>
            <span className={clsx(ARROW_SLOT, "justify-start")}>
              <ArrowIcon direction="left" className="shrink-0" />
            </span>
            {previousLabel}
          </span>
          <span className="sr-only transition-colors duration-200 group-hover:text-accent md:not-sr-only">
            {withLineBreaks(previous.title).replace(/\n/g, " ")}
          </span>
        </Link>
      )}

      {next && nextLabel && (
        <Link
          href={`/blog/${next.slug}`}
          rel="next"
          className="group ml-auto flex items-center gap-4 text-right"
        >
          <span className="sr-only transition-colors duration-200 group-hover:text-accent md:not-sr-only">
            {withLineBreaks(next.title).replace(/\n/g, " ")}
          </span>
          <span className={buttonStyles("secondary-grey")}>
            {nextLabel}
            <span className={clsx(ARROW_SLOT, "justify-end")}>
              <ArrowIcon direction="right" className="shrink-0" />
            </span>
          </span>
        </Link>
      )}
    </nav>
  );
}
