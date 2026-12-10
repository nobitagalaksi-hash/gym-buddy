import type { CollectionConfig, Where } from 'payload'
import { isAppUser, isPayloadAdmin } from '@/access/appAccess'

export const Bookings: CollectionConfig = {
  slug: 'bookings',
  admin: {
    useAsTitle: 'reference',
    group: 'Gym Buddy',
    defaultColumns: ['reference', 'customer', 'trainer', 'scheduledAt', 'status'],
  },
  access: {
    create: ({ req }) => {
      const user = req.user as { role?: string } | null
      return isAppUser(user) && user?.role === 'customer'
    },
    read: ({ req }) => {
      const user = req.user as { id: string; role?: string } | null
      if (isPayloadAdmin(user)) return true
      if (!user || !isAppUser(user)) return false
      return (
        user.role === 'trainer'
          ? { 'trainer.owner': { equals: user.id } }
          : { customer: { equals: user.id } }
      ) as Where
    },
    update: ({ req }) => {
      const user = req.user as { id: string; role?: string } | null
      if (isPayloadAdmin(user)) return true
      if (!user || !isAppUser(user)) return false
      return (
        user.role === 'trainer'
          ? { 'trainer.owner': { equals: user.id } }
          : { customer: { equals: user.id } }
      ) as Where
    },
    delete: ({ req }) => isPayloadAdmin(req.user),
  },
  hooks: {
    afterChange: [
      async ({ doc, operation, previousDoc, req }) => {
        const slotId = typeof doc.availability === 'object' ? doc.availability?.id : doc.availability
        if (!slotId) return doc

        if (operation === 'create') {
          await req.payload.update({
            collection: 'availability',
            id: slotId,
            overrideAccess: true,
            req,
            data: { available: false },
          })
        }

        if (operation === 'update' && previousDoc?.status !== 'cancelled' && doc.status === 'cancelled') {
          await req.payload.update({
            collection: 'availability',
            id: slotId,
            overrideAccess: true,
            req,
            data: { available: true },
          })
        }
        return doc
      },
    ],
    beforeValidate: [
      async ({ data, operation, originalDoc, req }) => {
        if (operation === 'update' && data?.status && originalDoc) {
          const user = req.user as { role?: string } | null
          if (isPayloadAdmin(user)) return data

          const previous = originalDoc.status as string
          const next = data.status as string
          const allowed =
            user?.role === 'customer'
              ? ['pending', 'accepted'].includes(previous) && next === 'cancelled'
              : user?.role === 'trainer'
                ? (previous === 'pending' && ['accepted', 'rejected'].includes(next)) ||
                  (previous === 'accepted' && next === 'completed')
                : false

          if (next !== previous && !allowed) {
            throw new Error('Perubahan status booking tidak diizinkan.')
          }
          return data
        }

        if (operation !== 'create') return data
        if (!data) return data
        const user = req.user as { id: string; role?: string } | null
        if (!isAppUser(user) || user?.role !== 'customer') {
          throw new Error('Hanya customer yang dapat membuat booking.')
        }

        data.customer = user.id
        data.reference = `GB-${Date.now().toString().slice(-8)}`
        data.status = 'pending'

        const trainerId = typeof data.trainer === 'object' ? data.trainer?.id : data.trainer
        const slotId =
          typeof data.availability === 'object' ? data.availability?.id : data.availability

        const trainer = await req.payload.findByID({
          collection: 'trainers',
          id: trainerId,
          depth: 0,
          overrideAccess: true,
          req,
        })
        if (trainer.verificationStatus !== 'verified') {
          throw new Error('Trainer belum terverifikasi.')
        }
        const serviceId = typeof data.service === 'object' ? data.service?.id : data.service
        const trainerServiceIds = (trainer.services ?? []).map((service) =>
          String(typeof service === 'object' ? service.id : service),
        )
        if (!trainerServiceIds.includes(String(serviceId))) {
          throw new Error('Layanan tidak tersedia untuk trainer ini.')
        }

        const slot = await req.payload.findByID({
          collection: 'availability',
          id: slotId,
          depth: 0,
          overrideAccess: true,
          req,
        })
        const slotTrainer = typeof slot.trainer === 'object' ? slot.trainer.id : slot.trainer
        if (!slot.available || String(slotTrainer) !== String(trainerId)) {
          throw new Error('Slot tidak tersedia untuk trainer ini.')
        }

        const conflicts = await req.payload.count({
          collection: 'bookings',
          where: {
            and: [
              { availability: { equals: slotId } },
              { status: { in: ['pending', 'accepted'] } },
            ],
          },
          overrideAccess: true,
          req,
        })
        if (conflicts.totalDocs > 0) {
          throw new Error('Slot ini baru saja dipesan. Silakan pilih waktu lain.')
        }
        data.scheduledAt = slot.startAt
        return data
      },
    ],
  },
  fields: [
    {
      name: 'reference',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      access: { update: ({ req }) => isPayloadAdmin(req.user) },
    },
    {
      name: 'customer',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      index: true,
      access: { update: ({ req }) => isPayloadAdmin(req.user) },
    },
    {
      name: 'trainer',
      type: 'relationship',
      relationTo: 'trainers',
      required: true,
      index: true,
      access: { update: ({ req }) => isPayloadAdmin(req.user) },
    },
    {
      name: 'service',
      type: 'relationship',
      relationTo: 'services',
      required: true,
      access: { update: ({ req }) => isPayloadAdmin(req.user) },
    },
    {
      name: 'availability',
      type: 'relationship',
      relationTo: 'availability',
      required: true,
      index: true,
      access: { update: ({ req }) => isPayloadAdmin(req.user) },
    },
    {
      name: 'scheduledAt',
      type: 'date',
      required: true,
      index: true,
      access: { update: ({ req }) => isPayloadAdmin(req.user) },
    },
    { name: 'address', type: 'textarea', required: true },
    { name: 'notes', type: 'textarea' },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      index: true,
      options: ['pending', 'accepted', 'rejected', 'cancelled', 'completed'],
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      min: 0,
      access: { update: ({ req }) => isPayloadAdmin(req.user) },
    },
  ],
  timestamps: true,
}
