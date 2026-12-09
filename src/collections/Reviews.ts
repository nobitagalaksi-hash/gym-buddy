import type { CollectionConfig } from 'payload'
import { isAppUser, isPayloadAdmin } from '@/access/appAccess'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: {
    useAsTitle: 'title',
    group: 'Gym Buddy',
  },
  access: {
    create: ({ req }) => {
      const user = req.user as { role?: string } | null
      return isAppUser(user) && user?.role === 'customer'
    },
    read: () => true,
    update: ({ req }) => {
      const user = req.user as { id: string } | null
      if (isPayloadAdmin(user)) return true
      if (!user || !isAppUser(user)) return false
      return { customer: { equals: user.id } }
    },
    delete: ({ req }) => isPayloadAdmin(req.user),
  },
  hooks: {
    beforeValidate: [
      async ({ data, operation, req }) => {
        if (operation !== 'create' || !data) return data
        const user = req.user as { id: string; role?: string } | null
        if (!user || !isAppUser(user) || user.role !== 'customer') {
          throw new Error('Hanya customer yang dapat memberikan ulasan.')
        }

        const bookingId = typeof data.booking === 'object' ? data.booking?.id : data.booking
        const booking = await req.payload.findByID({
          collection: 'bookings',
          id: bookingId,
          depth: 0,
          overrideAccess: true,
          req,
        })
        const customer =
          typeof booking.customer === 'object' ? booking.customer.id : booking.customer
        if (booking.status !== 'completed' || String(customer) !== String(user.id)) {
          throw new Error('Ulasan hanya tersedia untuk sesi yang telah selesai.')
        }

        data.customer = user.id
        data.trainer = typeof booking.trainer === 'object' ? booking.trainer.id : booking.trainer
        return data
      },
    ],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'booking',
      type: 'relationship',
      relationTo: 'bookings',
      required: true,
      unique: true,
    },
    { name: 'customer', type: 'relationship', relationTo: 'users', required: true },
    {
      name: 'trainer',
      type: 'relationship',
      relationTo: 'trainers',
      required: true,
      index: true,
    },
    { name: 'rating', type: 'number', required: true, min: 1, max: 5 },
    { name: 'comment', type: 'textarea', required: true },
  ],
  timestamps: true,
}
