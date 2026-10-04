import { defineField, defineType } from "sanity";
import { LinkIcon } from "@sanity/icons/Link";

export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'URL',
      type: 'string',
      description: 'Internal path (/blog) or full URL (https://basement.studio).',
      validation: (rule) => rule.required().custom((href) => {
        if (!href) return true
        const isValid = ['/', 'http://', 'https://', 'mailto:'].some((prefix) => href.startsWith(prefix),)
        return isValid || 'Must start with /, http://, https:// or mailto:'
      }),
    }),
  ],
  preview: {
    select: {
      title: 'label',
      subtitle: 'href',
    },
  },
})
