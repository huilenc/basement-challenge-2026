import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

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
  ],
  preview: {
    prepare: () => ({title: 'Site settings'}),
  },
})
