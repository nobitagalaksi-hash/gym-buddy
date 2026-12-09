import 'server-only'

import { cookies } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'

const SESSION_COOKIE = 'app-session'

export function createAppAuth(collection: 'users') {
  return {
    async currentUser() {
      const token = (await cookies()).get(SESSION_COOKIE)?.value
      if (!token) return null

      const authHeaders = new Headers({ Authorization: `JWT ${token}` })
      const payload = await getPayloadClient()
      const { user } = await payload.auth({ headers: authHeaders })
      if (!user || user.collection !== collection) return null
      return user
    },

    async login(email: string, password: string) {
      const payload = await getPayloadClient()
      const result = await payload.login({
        collection,
        data: { email, password },
      })
      if (!result.token || !result.user || result.user.collection !== collection) {
        throw new Error('Login gagal. Periksa kembali email dan password.')
      }

      const store = await cookies()
      store.set(SESSION_COOKIE, result.token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      })
      return result.user
    },

    async logout() {
      const store = await cookies()
      store.delete(SESSION_COOKIE)
    },
  }
}

export const appAuth = createAppAuth('users')
