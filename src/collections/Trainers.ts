import type { CollectionConfig, Where } from 'payload'
import { adminOnly, isAppUser, isPayloadAdmin } from '@/access/appAccess'

export const Trainers: CollectionConfig = {
  slug: 'trainers',
  admin: {
    useAsTitle: 'name',
    group: 'Gym Buddy',
    defaultColumns: ['name', 'specialty', 'city', 'verificationStatus'],
  },
  access: {
    create: ({ req }) => {
      const user = req.user as { role?: string } | null
      return isPayloadAdmin(user) || (isAppUser(user) && user?.role === 'trainer')
    },
    read: ({ req }) => {
      const user = req.user as { id: string; role?: string } | null
      if (isPayloadAdmin(user)) return true
      if (isAppUser(user) && user?.role === 'trainer') {
        return {
          or: [{ verificationStatus: { equals: 'verified' } }, { owner: { equals: user.id } }],
        } as Where
      }
      return { verificationStatus: { equals: 'verified' } }
    },
    update: ({ req }) => {
      const user = req.user as { id: string; role?: string } | null
      if (isPayloadAdmin(user)) return true
      if (!isAppUser(user) || user?.role !== 'trainer') return false
      return { owner: { equals: user.id } }
    },
    delete: adminOnly,
  },
  hooks: {
    beforeValidate: [
      ({ data, operation, req }) => {
        if (!data) return data
        const user = req.user as { id: string; role?: string } | null
        if (operation === 'create' && isAppUser(user) && user?.role === 'trainer') {
          data.owner = user.id
          data.verificationStatus = 'pending'
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'owner',
      type: 'relationship',
      relationTo: 'users',
      index: true,
    },
    { name: 'name', type: 'text', required: true, index: true },
    { name: 'slug', type: 'slug', useAsSlug: 'name' },
    { name: 'photo', type: 'upload', relationTo: 'media', required: true },
    { name: 'specialty', type: 'text', required: true, index: true },
    {
      name: 'level',
      type: 'select',
      required: false,
      defaultValue: 'junior',
      index: true,
      options: [
        { label: 'Professional', value: 'professional' },
        { label: 'Senior', value: 'senior' },
        { label: 'Junior', value: 'junior' },
      ],
    },
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      required: true,
    },
    { name: 'bio', type: 'textarea', required: true },
    { name: 'experienceYears', type: 'number', required: true, min: 0 },
    { name: 'price', type: 'number', required: true, min: 0 },
    { name: 'city', type: 'text', required: true, index: true },
    { name: 'serviceArea', type: 'text', required: true },
    { name: 'rating', type: 'number', defaultValue: 0, min: 0, max: 5 },
    { name: 'reviewCount', type: 'number', defaultValue: 0, min: 0 },
    {
      name: 'certifications',
      type: 'array',
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    {
      name: 'verificationStatus',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      index: true,
      options: ['pending', 'verified', 'rejected'],
      access: {
        create: ({ req }) => isPayloadAdmin(req.user),
        update: ({ req }) => isPayloadAdmin(req.user),
      },
    },
  ],
  timestamps: true,
}
