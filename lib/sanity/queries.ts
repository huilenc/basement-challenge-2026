import { defineQuery } from "next-sanity";

const imageFields = `
  asset,
  hotspot,
  crop,
  alt
`;

// Posts and categories are told apart by their slug, not their id. The whole
// list travels to the browser for filtering, and ids are long random strings
// that do not compress.
const postFields = `
  title,
  "slug": slug.current,
  publishedAt,
  "categories": categories[]->{title, "slug": slug.current}
`;

const postCardFields = `
  ${postFields},
  coverImage {${imageFields}}
`;

const featuredPostFields = `
  ${postCardFields},
  excerpt
`;

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_id == "siteSettings"][0] {
    title,
    description,
    name,
    url,
    language,
    shareImage {asset, hotspot, crop},
    "favicon": favicon.asset->url,
    logo {
      alt,
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    },
    navigation[] {_key, label, href},
    navCta {label, href},
    footerColumns[] {
      _key,
      title,
      links[] {_key, label, href}
    },
    footerWordmark {
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    },
    copyright,
    footerNote,
    footerBadge {
      alt,
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    },
    notFound {
      code,
      heading,
      text,
      cta {label, href}
    },
    labels {
      skipToContent,
      mainNavigation,
      openMenu,
      closeMenu,
      opensInNewTab
    },
  }
`);

export const BLOG_PAGE_QUERY = defineQuery(`
  *[_id == "blogPage"][0] {
    heading,
    postsHeading,
    featuredCtaLabel,
    allPostsLabel,
    filtersLabel,
    postCtaLabel,
    loadMoreLabel,
    postsPerPage,
    "featuredPost": coalesce(
      featuredPost->{${featuredPostFields}},
      *[_type == "post" && defined(slug.current)]
        | order(publishedAt desc, _id asc)[0] {${featuredPostFields}}
    )
  }
`);

export const CATEGORIES_QUERY = defineQuery(`
    *[_type == "category" && defined(slug.current)]
    | order(title asc) {
      title,
      "slug": slug.current
    }
  `);

  export const POSTS_QUERY = defineQuery(`
    *[
      _type == "post"
      && defined(slug.current)
      && slug.current != $excludeSlug
      && (!defined($categoryId)
      || $categoryId in categories[]._ref)
    ] | order(publishedAt desc, _id asc)[0...100] { ${postCardFields} }
  `);

export const POST_SLUGS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)].slug.current
`);

// Every post as plain data, for the sitemap, the feed and the files written
// for language models. `pt::text` turns rich text into plain text.
export const POSTS_INDEX_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc, _id asc) {
    title,
    "slug": slug.current,
    publishedAt,
    _updatedAt,
    excerpt,
    "authors": authors[]->name,
    "categories": categories[]->title,
    "intro": pt::text(intro),
    "body": pt::text(body)
  }
`);

export const POST_LABELS_QUERY = defineQuery(`
  *[_id == "blogPage"][0] {
    backLabel,
    previousLabel,
    nextLabel,
    relatedHeading,
    postCtaLabel
  }
`);

// Neighbours follow the blog's order: newest first, ties broken by _id.
export const POST_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    _updatedAt,
    excerpt,
    intro,
    coverImage {${imageFields}},
    "authors": authors[]->{_id, name},
    "categories": categories[]->{_id, title, "slug": slug.current},
    body[] {
      ...,
      _type == "image" => {${imageFields}, caption}
    },
    "previous": *[
      _type == "post"
      && defined(slug.current)
      && (publishedAt < ^.publishedAt || (publishedAt == ^.publishedAt && _id > ^._id))
    ] | order(publishedAt desc, _id asc)[0] {title, "slug": slug.current},
    "next": *[
      _type == "post"
      && defined(slug.current)
      && (publishedAt > ^.publishedAt || (publishedAt == ^.publishedAt && _id < ^._id))
    ] | order(publishedAt asc, _id desc)[0] {title, "slug": slug.current},
    "related": *[
      _type == "post"
      && defined(slug.current)
      && _id != ^._id
      && count(categories[@._ref in ^.^.categories[]._ref]) > 0
    ] | order(publishedAt desc, _id asc)[0...3] {${postCardFields}}
  }
`);
