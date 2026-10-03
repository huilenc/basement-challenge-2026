import { defineField, defineType } from "sanity";
import { BlockquoteIcon } from "@sanity/icons/Blockquote";

export const pullQuote = defineType({
  name: 'pullQuote',
  title: 'Pull quote',
  type: 'object',
  icon: BlockquoteIcon,
  fields: [
    defineField({
      name: 'quote',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      type: 'string',
      description: 'Who said it.',
    }),
    defineField({
      name: 'role',
      type: 'string',
      description: 'Their job title.',
    }),
  ],
  preview: {
    select: {
      title: 'quote',
      subtitle: 'name',
    },
  },
})
