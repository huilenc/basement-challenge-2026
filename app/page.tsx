import { defineQuery } from "next-sanity";
import { client } from "@/lib/sanity/client";
import { Text } from "@/components/ui/Text";

const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)]
  | order(publishedAt desc, _id asc) {
    _id,
    title,
    publishedAt,
    "slug": slug.current
  }
`);

export default async function Page() {
  const posts = await client.fetch(POSTS_QUERY);

  return (
    <main
      className="mx-auto w-full max-w-[1372px] px-4 py-16
      md:px-8"
    >
      <Text variant="h1">Posts from Sanity</Text>
      <ul className="mt-8 flex flex-col gap-4">
        {posts.map((post) => (
          <li key={post._id}>
            <Text variant="body-semibold">{post.title}</Text>
            <Text variant="caption" className="text-muted">
              {post.publishedAt}
            </Text>
          </li>
        ))}
      </ul>
    </main>
  );
}
