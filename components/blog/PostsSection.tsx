import type { ComponentProps } from "react";
import { withLineBreaks } from "@/lib/lineBreaks";
import { PostsExplorer } from "@/components/blog/PostsExplorer";
import { Container } from "@/components/ui/Container";
import { Text } from "@/components/ui/Text";

type PostsSectionProps = ComponentProps<typeof PostsExplorer> & {
  heading: string | null;
};

/**
 * The light section of the blog page: its heading and the post explorer.
 */
export function PostsSection({
  heading,
  ...explorer
}: PostsSectionProps) {
  return (
    <section className="theme-light pt-3.25 pb-10 md:pt-14.5 md:pb-17">
      <Container>
        {heading && (
          <Text as="h2" variant="display" className="mb-38.75 max-w-57.5 whitespace-pre-line md:mb-48 md:max-w-189">
            {withLineBreaks(heading)}
          </Text>
        )}

        <PostsExplorer {...explorer} />
      </Container>
    </section>
  );
}
