import type { Access, FieldAccess } from 'payload'

export const isPayloadAdmin = (user: unknown): boolean =>
  Boolean(user && typeof user === 'object' && 'collection' in user && user.collection === 'admins')

export const isAppUser = (user: unknown): boolean =>
  Boolean(user && typeof user === 'object' && 'collection' in user && user.collection === 'users')

export const adminOnly: Access = ({ req }) => isPayloadAdmin(req.user)

export const appUserOrAdmin: Access = ({ req }) => isPayloadAdmin(req.user) || isAppUser(req.user)

export const adminFieldOnly: FieldAccess = ({ req }) => isPayloadAdmin(req.user)
