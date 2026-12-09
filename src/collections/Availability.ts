import type { CollectionConfig } from 'payload'
import { isAppUser, isPayloadAdmin } from '@/access/appAccess'

export const Availability: CollectionConfig = {
  slug: 'availability',
  admin: {
    useAsTitle: 'label',
    group: 'Gym Buddy',
    defaultColumns: ['label', 'trainer', 'startAt', 'available'],
  },
  access: {
    create: ({ req }) => {
      const user = req.user as { role?: string } | null
      return isPayloadAdmin(user) || (isAppUser(user) && user?.role === 'trainer')
    },
    read: () => true,
    update: ({ req }) => {
      const user = req.user as { id: string; role?: string } | null
      if (isPayloadAdmin(user)) return true
      if (!isAppUser(user) || user?.role !== 'trainer') return false
      return { 'trainer.owner': { equals: user.id } }
    },
    delete: ({ req }) => {
      const user = req.user as { id: string; role?: string } | null
      if (isPayloadAdmin(user)) return true
      if (!isAppUser(user) || user?.role !== 'trainer') return false
      return { 'trainer.owner': { equals: user.id } }
    },
  },
  hooks: {
    beforeValidate: [
      async ({ data, operation, req }) => {
        if (operation !== 'create' || !data) return data
        const user = req.user as { id: string; role?: string } | null
        if (!user || !isAppUser(user) || user.role !== 'trainer') return data

        const trainerId = typeof data.trainer === 'object' ? data.trainer?.id : data.trainer
        const trainer = await req.payload.findByID({
          collection: 'trainers',
          id: trainerId,
          depth: 0,
          overrideAccess: true,
          req,
        })
        const owner = typeof trainer.owner === 'object' ? trainer.owner?.id : trainer.owner
        if (String(owner) !== String(user.id)) {
          throw new Error('Slot hanya dapat dibuat untuk profil trainer sendiri.')
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'label', type: 'text', required: true },
    {
      name: 'trainer',
      type: 'relationship',
      relationTo: 'trainers',
      required: true,
      index: true,
    },
    { name: 'startAt', type: 'date', required: true, index: true },
    { name: 'endAt', type: 'date', required: true },
    { name: 'available', type: 'checkbox', defaultValue: true, index: true },
  ],
  timestamps: true,
}
