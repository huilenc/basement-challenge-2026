import { defineField } from "sanity";

export const altField = defineField({
  name: 'alt',
  title: 'Alternative text',
  type: 'string',
  description: 'Describes the image for screen readers. Required when an image is set.',
  validation: (rule) => rule.custom((alt, context) => {
    const parent = context.parent as { asset?: { _ref?: string } } | undefined

    if (parent?.asset?._ref && !alt) return 'Alternative text is required'
    return true
  }),
})
