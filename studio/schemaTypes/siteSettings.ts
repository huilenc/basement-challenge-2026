import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'
import {altField} from './shared/altField'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {
      name: 'general',
      title: 'General',
      default: true,
    },
    {
      name: 'header',
      title: 'Header',
    },
    {
      name: 'footer',
      title: 'Footer',
    },
    {
      name: 'interface',
      title: 'Interface labels',
    },
    {
      name: 'notFound',
      title: 'Not found page',
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Site title',
      type: 'string',
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Site description',
      type: 'text',
      rows: 3,
      group: 'general',
      description: 'Default description for search engines and social sharing.',
    }),
    defineField({
      name: 'name',
      title: 'Site name',
      type: 'string',
      group: 'general',
      description:
        'Short name of the site or brand. It follows a post title in the browser tab ("Post title | name") and names the publisher for search engines.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Site address',
      type: 'url',
      group: 'general',
      description:
        'Public address of the site, such as https://example.com. Used for the sitemap, links in shared previews, and to tell search engines which address is the real one.',
      validation: (rule) => rule.required().uri({scheme: ['https']}),
    }),
    defineField({
      name: 'language',
      type: 'string',
      group: 'general',
      description:
        'Language of the site, as a code such as en or es-AR. It tells browsers and screen readers how to read the pages, and sets how dates are written.',
      initialValue: 'en',
      validation: (rule) =>
        rule.required().regex(/^[a-z]{2,3}(-[A-Z]{2})?$/, {name: 'language code', invert: false}),
    }),
    defineField({
      name: 'shareImage',
      title: 'Sharing image',
      type: 'image',
      group: 'general',
      description:
        'Shown when a page is shared on a social network or in a chat. Posts use their own cover image. 1200 × 630 px works best.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'favicon',
      type: 'image',
      group: 'general',
      description: 'Small icon shown in the browser tab. A square SVG works best.',
      options: {accept: 'image/svg+xml,image/png'},
    }),
    defineField({
      name: 'logo',
      type: 'image',
      group: 'header',
      description:
        'Shown at the left of the header and links to the blog. Its alternative text is the name screen readers announce for that link.',
      fields: [altField],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'navigation',
      type: 'array',
      group: 'header',
      of: [defineArrayMember({type: 'link'})],
    }),
    defineField({
      name: 'navCta',
      title: 'Header button',
      type: 'link',
      group: 'header',
    }),
    defineField({
      name: 'footerColumns',
      title: 'Footer columns',
      type: 'array',
      group: 'footer',
      of: [
        defineArrayMember({
          name: 'footerColumn',
          title: 'Column',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'links',
              type: 'array',
              of: [defineArrayMember({type: 'link'})],
            }),
          ],
          preview: {
            select: {title: 'title'},
          },
        }),
      ],
    }),
    defineField({
      name: 'footerWordmark',
      title: 'Footer wordmark',
      type: 'image',
      group: 'footer',
      description:
        'Large decorative mark across the bottom of the footer. Use an image cropped to the edges of the artwork, with no padding.',
    }),
    defineField({
      name: 'copyright',
      type: 'string',
      group: 'footer',
    }),
    defineField({
      name: 'footerNote',
      title: 'Footer note',
      type: 'string',
      group: 'footer',
      description: 'Short text at the bottom right of the footer.',
    }),
    defineField({
      name: 'footerBadge',
      title: 'Footer note badge',
      type: 'image',
      group: 'footer',
      description: 'Small logo shown next to the footer note.',
      fields: [altField],
    }),
    defineField({
      name: 'notFound',
      title: 'Not found page',
      type: 'object',
      group: 'notFound',
      description: 'Shown when a visitor opens an address that does not exist.',
      fields: [
        defineField({
          name: 'code',
          type: 'string',
          description: 'Short code shown above the heading and, very large, behind the text. Usually 404.',
        }),
        defineField({
          name: 'heading',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'text',
          type: 'text',
          rows: 2,
          description: 'One or two sentences under the heading.',
        }),
        defineField({
          name: 'cta',
          title: 'Button',
          type: 'link',
          description: 'Where to send the visitor next, usually the blog.',
        }),
      ],
    }),
    defineField({
      name: 'labels',
      title: 'Interface labels',
      type: 'object',
      group: 'interface',
      description: 'Short texts for controls and screen readers that are not part of any page content.',
      fields: [
        defineField({
          name: 'skipToContent',
          title: 'Skip link',
          type: 'string',
          description: 'First focusable link on every page. Lets keyboard users jump past the header.',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'mainNavigation',
          title: 'Main navigation name',
          type: 'string',
          description: 'Name screen readers announce for the header navigation.',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'openMenu',
          title: 'Open menu button',
          type: 'string',
          description: 'Name of the mobile menu button while the menu is closed.',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'closeMenu',
          title: 'Close menu button',
          type: 'string',
          description: 'Name of the mobile menu button while the menu is open.',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'opensInNewTab',
          title: 'New tab notice',
          type: 'string',
          description: 'Announced after the label of every link that opens in a new tab.',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Site settings'}),
  },
})
