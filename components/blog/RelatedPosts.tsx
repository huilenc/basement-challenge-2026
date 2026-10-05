import { POST_QUERY_RESULT } from "@/sanity.types";
import { PostCard } from "@/components/blog/PostCard";
import { Container } from "@/components/ui/Container";

type RelatedPostsProps = {
  heading: string | null;
  posts: NonNullable<POST_QUERY_RESULT>["related"];
  ctaLabel: string | null;
};

/**
 * Posts that share a category with the current one. Stacked on phones;
 * from `md` up a row that scrolls sideways and fades out at the right edge.
 */
export function RelatedPosts({
  heading,
  posts,
  ctaLabel
}: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section className="overflow-x-clip">
      <Container className="md:grid md:grid-cols-[14.625rem_minmax(0,1fr)]">
        {heading && (
          <h2 className="text-h1 md:max-w-33.25">{heading}</h2>
        )}

        {/* The row runs past the container to the right edge of the viewport. */}
        <ul className="mt-3 flex flex-col gap-3 md:mt-0 md:mask-fade-right md:-mr-[max(2rem,calc((100vw-85.75rem)/2))] md:flex-row md:gap-8 md:overflow-x-auto md:pr-104.25 md:scrollbar-none">
          {posts.map((post) => (
            <li key={post._id} className="md:w-109 md:shrink-0">
              <PostCard
                post={post}
                image="always"
                ctaLabel={ctaLabel}
                tone="dark"
                headingLevel="h3"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
