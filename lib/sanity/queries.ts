import { defineQuery } from "next-sanity";

const imageFields = `
  asset,
  hotspot,
  crop,
  alt,
  "lqip": asset->metadata.lqip
`;

const postCardFields = `
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  coverImage {${imageFields}},
  "categories": categories[]->{_id, title, "slug": slug.current}
`;

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_id == "siteSettings"][0] {
    title,
    description,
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
      featuredPost->{${postCardFields}},
      *[_type == "post" && defined(slug.current)]
        | order(publishedAt desc, _id asc)[0] {${postCardFields}}
    )
  }
`);

export const CATEGORIES_QUERY = defineQuery(`
    *[_type == "category" && defined(slug.current)]
    | order(title asc) {
      _id,
      title,
      "slug": slug.current
    }
  `);

  export const POSTS_QUERY = defineQuery(`
    *[
      _type == "post"
      && defined(slug.current)
      && _id != $excludeId
      && (!defined($categoryId)
      || $categoryId in categories[]._ref)
    ] | order(publishedAt desc, _id asc)[0...100] { ${postCardFields} }
  `);
