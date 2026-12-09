import type { CollectionConfig } from 'payload'
import { adminOnly } from '@/access/appAccess'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'name',
    group: 'Gym Buddy',
    defaultColumns: ['name', 'category', 'active'],
  },
  access: {
    create: adminOnly,
    read: () => true,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'slug', useAsSlug: 'name' },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: ['strength', 'pilates-yoga', 'weight-loss', 'mobility'],
    },
    { name: 'description', type: 'textarea', required: true },
    { name: 'active', type: 'checkbox', defaultValue: true },
  ],
  timestamps: true,
}
