import {defineArrayMember, defineField, defineType} from 'sanity'

export const guideType = defineType({
  name: 'guide',
  title: 'Guide',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role/Title',
      type: 'string',
      description: 'e.g., "Founder and Lead Guide", "Driver Guide", "Camel Guide", "Camp Host"',
    }),
    defineField({
      name: 'profileImage',
      title: 'Profile Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Optional. Without a photo the card shows the guide\'s initial.',
    }),
    defineField({
      name: 'bio',
      title: 'Biography',
      type: 'text',
      rows: 6,
      description: 'Guide background and expertise',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'languages',
      title: 'Languages Spoken',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Languages the guide speaks',
    }),
    defineField({
      name: 'experience',
      title: 'Years of Experience',
      type: 'string',
      description: 'e.g., "15 years", "Over 20 years"',
    }),
    defineField({
      name: 'guestQuote',
      title: 'Guest Quote',
      type: 'object',
      description: 'A short line from a real guest review about this guide (e.g. Tripadvisor).',
      fields: [
        defineField({name: 'text', title: 'Quote', type: 'text', rows: 3}),
        defineField({name: 'author', title: 'Guest name', type: 'string', description: 'First name only, e.g. "Cortney"'}),
      ],
    }),
    defineField({
      name: 'specialties',
      title: 'Specialties',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Areas of expertise',
      options: {
        list: [
          {title: 'Cultural Heritage', value: 'culture'},
          {title: 'Desert Navigation', value: 'navigation'},
          {title: 'Traditional Music', value: 'music'},
          {title: 'Photography', value: 'photography'},
          {title: 'Astronomy', value: 'astronomy'},
          {title: 'Cuisine', value: 'cuisine'},
          {title: 'Adventure', value: 'adventure'},
          {title: 'Storytelling', value: 'storytelling'},
        ],
      },
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
      validation: (Rule) => Rule.integer().min(0),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      role: 'role',
      media: 'profileImage',
    },
    prepare({title, role, media}) {
      return {
        title,
        subtitle: role || 'Guide',
        media,
      }
    },
  },
})

