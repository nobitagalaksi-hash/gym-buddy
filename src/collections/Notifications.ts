import type { CollectionConfig } from 'payload'
import { isAppUser, isPayloadAdmin } from '@/access/appAccess'

export const Notifications: CollectionConfig = {
  slug: 'notifications',
  admin: {
    useAsTitle: 'title',
    group: 'Gym Buddy',
  },
  access: {
    create: ({ req }) => isPayloadAdmin(req.user),
    read: ({ req }) => {
      const user = req.user as { id: string } | null
      if (isPayloadAdmin(user)) return true
      if (!user || !isAppUser(user)) return false
      return { recipient: { equals: user.id } }
    },
    update: ({ req }) => {
      const user = req.user as { id: string } | null
      if (isPayloadAdmin(user)) return true
      if (!user || !isAppUser(user)) return false
      return { recipient: { equals: user.id } }
    },
    delete: ({ req }) => isPayloadAdmin(req.user),
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'message', type: 'textarea', required: true },
    {
      name: 'recipient',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      index: true,
    },
    { name: 'booking', type: 'relationship', relationTo: 'bookings' },
    { name: 'read', type: 'checkbox', defaultValue: false, index: true },
  ],
  timestamps: true,
}
