import { PortableText, type PortableTextComponents } from "next-sanity";
import { POST_QUERY_RESULT } from "@/sanity.types";
import { SanityImage } from "@/components/ui/SanityImage";
import { SiteLink } from "@/components/ui/SiteLink";
import { Text } from "@/components/ui/Text";

type Body = NonNullable<NonNullable<POST_QUERY_RESULT>["body"]>;

// Blocks flow in normal layout so adjacent margins collapse: a heading or a
// quote opens a new section with the large gap, text inside a section sits close.
const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <Text as="h2" variant="h1" className="mt-12 first:mt-0 md:mt-20">
        {children}
      </Text>
    ),
    h3: ({ children }) => (
      <Text as="h3" variant="h2" className="mt-12 first:mt-0 md:mt-20">
        {children}
      </Text>
    ),
    lead: ({ children }) => (
      <p className="mt-4 text-small font-semibold first:mt-0 md:mt-6 md:text-h2">
        {children}
      </p>
    ),
    normal: ({ children }) => (
      <p className="mt-4 text-small first:mt-0 md:mt-6 md:text-body">
        {children}
      </p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mt-4.5 list-disc pl-5.5 text-small md:mt-5 md:pl-6 md:text-body">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mt-4.5 list-decimal pl-5.5 text-small md:mt-5 md:pl-6 md:text-body">
        {children}
      </ol>
    ),
  },
  marks: {
    link: ({ value, children }) => (
      <SiteLink
        href={value?.href ?? "#"}
        className="underline underline-offset-2 transition-colors duration-200 hover:text-accent"
      >
        {children}
      </SiteLink>
    ),
  },
  types: {
    pullQuote: ({ value }) => (
      <figure className="my-12 first:mt-0 md:my-20">
        <Text as="blockquote" variant="h1" className="before:content-['“'] after:content-['”']">
          {value.quote}
        </Text>
        {(value.name || value.role) && (
          <figcaption className="mt-4 flex gap-2 text-caption font-semibold md:mt-6 md:text-body">
            {value.name && <span>{value.name}</span>}
            {value.role && <span className="text-subtle">{value.role}</span>}
          </figcaption>
        )}
      </figure>
    ),
    image: ({ value }) => (
      <figure className="my-12 first:mt-0 md:my-20">
        <SanityImage
          image={value}
          width={904}
          height={508}
          sizes="(min-width: 768px) 904px, calc(100vw - 24px)"
          className="h-auto w-full"
        />
        {value.caption && (
          <figcaption className="mt-2 text-caption text-subtle">
            {value.caption}
          </figcaption>
        )}
      </figure>
    ),
  },
};

/**
 * The post's rich text: headings, lead and body paragraphs, lists, links,
 * images and pull quotes, as editors arrange them in Sanity.
 */
export function PostBody({ body }: { body: Body }) {
  return <PortableText value={body} components={components} />;
}
