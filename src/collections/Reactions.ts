import { CollectionConfig } from 'payload'

export const Reactions: CollectionConfig = {
  slug: 'reactions',
  access: {
    read: () => true,
    create: () => true,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  fields: [
    {
      name: 'post',
      type: 'relationship',
      relationTo: 'posts',
      required: true,
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'like',
      options: [
        {
          label: 'Like',
          value: 'like',
        },
      ],
    },
  ],
  timestamps: true,
}