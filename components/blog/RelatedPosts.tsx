import { POST_QUERY_RESULT } from "@/sanity.types";
import { PostCard } from "@/components/blog/PostCard";
import { Container } from "@/components/ui/Container";
import { DragScroll } from "../ui/DragScroll";

type RelatedPostsProps = {
  heading: string | null;
  posts: NonNullable<POST_QUERY_RESULT>["related"];
  ctaLabel: string | null;
  /** Language code from Site settings, for the dates. */
  locale?: string | null;
};

/**
 * Posts that share a category with the current one. Stacked on phones;
 * from `md` up a row that scrolls sideways and fades out at the right edge.
 */
export function RelatedPosts({
  heading,
  posts,
  ctaLabel,
  locale
}: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section className="overflow-x-clip">
      <Container className="md:grid md:grid-cols-[14.625rem_minmax(0,1fr)]">
        {heading && (
          <h2 className="text-h1 md:max-w-33.25">{heading}</h2>
        )}

        {/* The row runs past the container to the right edge of the viewport.
            Its padding leaves room for the focus ring, which a scroll box would clip,
            and its scroll padding brings a focused card clear of the fade.
            The fade lifts while a card has keyboard focus, so none is read through it. */}
        <DragScroll className="md:cursor-grab md:select-none md:active:cursor-grabbing md:[&_img]:pointer-events-none mt-3 flex flex-col gap-3 md:-mt-2 md:mask-fade-right md:has-[:focus-visible]:[mask-image:none] md:-mr-[max(2rem,calc((100vw-85.75rem)/2))] md:-mb-2 md:-ml-2 md:flex-row md:gap-8 md:overflow-x-auto md:py-2 md:pr-104.25 md:pl-2 md:scroll-pe-104.25 md:scrollbar-none">
          {posts.map((post) => (
            <li key={post.slug} className="md:w-109 md:shrink-0">
              <PostCard
                post={post}
                image="always"
                ctaLabel={ctaLabel}
                locale={locale}
                tone="dark"
                headingLevel="h3"
              />
            </li>
          ))}
        </DragScroll>
      </Container>
    </section>
  );
}
