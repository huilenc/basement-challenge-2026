import {defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons/Home'

export const blogPage = defineType({
  name: 'blogPage',
  title: 'Blog page',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'heading',
      type: 'string',
      description: 'Main heading at the top of the blog page.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featuredPost',
      title: 'Featured post',
      type: 'reference',
      to: [{type: 'post'}],
      description: 'Highlighted below the heading. If empty, the latest post is used.',
    }),
    defineField({
      name: 'featuredCtaLabel',
      title: 'Featured post button label',
      type: 'string',
      initialValue: 'Read full blog post',
    }),
    defineField({
      name: 'postsHeading',
      title: 'Posts heading',
      type: 'string',
      description: 'Heading above the list of posts.',
    }),
    defineField({
      name: 'filtersLabel',
      title: 'Category filter name',
      type: 'string',
      description: 'Name screen readers announce for the group of category filters.',
      initialValue: 'Filter posts by category',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'allPostsLabel',
      title: '"All posts" filter label',
      type: 'string',
      initialValue: 'All posts',
    }),
    defineField({
      name: 'postCtaLabel',
      title: 'Post card button label',
      type: 'string',
      description: 'Shown at the bottom of every post card.',
      initialValue: 'Read more',
    }),
    defineField({
      name: 'postsPerPage',
      title: 'Posts per page',
      type: 'number',
      description: 'How many posts are shown before "Load more".',
      initialValue: 6,
      validation: (rule) => rule.required().integer().min(1).max(24),
    }),
    defineField({
      name: 'backLabel',
      title: '"Go back" link label',
      type: 'string',
      description: 'Link at the top of every post that returns to the blog.',
      initialValue: 'Go back',
    }),
    defineField({
      name: 'previousLabel',
      title: '"Previous post" button label',
      type: 'string',
      initialValue: 'Previous',
    }),
    defineField({
      name: 'nextLabel',
      title: '"Next post" button label',
      type: 'string',
      initialValue: 'Next',
    }),
    defineField({
      name: 'relatedHeading',
      title: 'Related posts heading',
      type: 'string',
      description: 'Heading above the related posts at the end of every post.',
      initialValue: 'Related Posts',
    }),
    defineField({
      name: 'loadMoreLabel',
      title: '"Load more" button label',
      type: 'string',
      initialValue: 'Load more',
    }),
  ],
  preview: {
    prepare: () => ({
      title: 'Blog page',
    }),
  },
})
