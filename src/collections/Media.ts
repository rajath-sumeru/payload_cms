import { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  
  upload: {
    staticURL: '/media',
    staticDir: 'media',
    mimeTypes: ['image/*', 'video/*'],
  },
  
  access: {
    read: () => true, // Anyone can view
    create: ({ req: { user } }) => !!user, // Only authenticated users can upload
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Alt Text (for accessibility)',
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Caption',
    },
  ],
}