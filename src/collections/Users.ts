import type { CollectionConfig } from 'payload'
import { adminFieldOnly, isAppUser, isPayloadAdmin } from '@/access/appAccess'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7,
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
  },
  admin: {
    useAsTitle: 'name',
    group: 'Gym Buddy',
  },
  access: {
    create: () => true,
    read: ({ req }) => {
      if (isPayloadAdmin(req.user)) return true
      if (!isAppUser(req.user)) return false
      return { id: { equals: req.user?.id } }
    },
    update: ({ req }) => {
      if (isPayloadAdmin(req.user)) return true
      if (!isAppUser(req.user)) return false
      return { id: { equals: req.user?.id } }
    },
    delete: ({ req }) => isPayloadAdmin(req.user),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'customer',
      saveToJWT: true,
      options: [
        { label: 'Customer', value: 'customer' },
        { label: 'Trainer', value: 'trainer' },
      ],
      validate: (value: unknown) =>
        value === 'customer' || value === 'trainer' ? true : 'Role harus customer atau trainer.',
      access: {
        update: adminFieldOnly,
      },
    },
    {
      name: 'address',
      type: 'textarea',
    },
  ],
  timestamps: true,
}
