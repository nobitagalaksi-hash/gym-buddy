'use server'

import { redirect } from 'next/navigation'
import { appAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'

export type AuthState = { error?: string }

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? '').trim()
}

export async function loginAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const email = text(formData, 'email').toLowerCase()
  const password = text(formData, 'password')
  if (!email || !password) return { error: 'Email dan password wajib diisi.' }

  try {
    await appAuth.login(email, password)
  } catch (error) {
    console.error('Login gagal:', error)
    return { error: 'Email atau password tidak sesuai, atau database belum dapat dijangkau.' }
  }
  redirect('/dashboard')
}

export async function registerAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const name = text(formData, 'name')
  const email = text(formData, 'email').toLowerCase()
  const phone = text(formData, 'phone')
  const password = text(formData, 'password')
  const role = text(formData, 'role')

  if (!name || !email || !phone || password.length < 8) {
    return {
      error: 'Lengkapi data. Password harus memiliki minimal 8 karakter.',
    }
  }
  if (role !== 'customer' && role !== 'trainer') {
    return { error: 'Pilih jenis akun yang valid.' }
  }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'users',
      overrideAccess: false,
      data: { name, email, phone, password, role },
    })
  } catch (error) {
    console.error('Registrasi gagal:', error)
    return {
      error: 'Akun belum dapat dibuat. Periksa koneksi database atau gunakan email yang belum terdaftar.',
    }
  }
  redirect('/login?registered=1')
}

export async function logoutAction() {
  await appAuth.logout()
  redirect('/')
}
