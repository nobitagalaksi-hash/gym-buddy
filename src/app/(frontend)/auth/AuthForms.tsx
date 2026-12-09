'use client'

import { useEffect, useActionState } from 'react'
import { loginAction, registerAction, type AuthState } from '@/app/(frontend)/auth/actions'

const initialState: AuthState = {}

export function LoginForm({ registered = false }: { registered?: boolean }) {
  const [state, action, pending] = useActionState(loginAction, initialState)

  useEffect(() => {
    if (!registered) return
    window.alert('Akun berhasil dibuat. Silakan masuk dengan email dan password Anda.')
    window.history.replaceState({}, '', '/login')
  }, [registered])

  return (
    <form action={action} className="space-y-4">
      <label className="form-label">
        Email
        <input
          className="form-input"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="nama@email.com"
          required
        />
      </label>
      <label className="form-label">
        Password
        <input
          className="form-input"
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="Masukkan password"
          required
        />
      </label>
      {state.error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>
      ) : null}
      <button
        className="btn-primary w-full px-6 py-4 disabled:opacity-60"
        type="submit"
        disabled={pending}
      >
        {pending ? 'Memproses...' : 'Masuk ke akun'}
      </button>
    </form>
  )
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, initialState)
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <label className="form-label sm:col-span-2">
        Nama lengkap
        <input className="form-input" name="name" autoComplete="name" required />
      </label>
      <label className="form-label">
        Email
        <input className="form-input" type="email" name="email" autoComplete="email" required />
      </label>
      <label className="form-label">
        Nomor telepon
        <input className="form-input" name="phone" autoComplete="tel" required />
      </label>
      <label className="form-label">
        Jenis akun
        <select className="form-input" name="role" defaultValue="customer">
          <option value="customer">Customer</option>
          <option value="trainer">Trainer</option>
        </select>
      </label>
      <label className="form-label">
        Password
        <input
          className="form-input"
          type="password"
          name="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </label>
      {state.error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">
          {state.error}
        </p>
      ) : null}
      <button
        className="btn-primary w-full px-6 py-4 disabled:opacity-60 sm:col-span-2"
        type="submit"
        disabled={pending}
      >
        {pending ? 'Membuat akun...' : 'Buat akun Gym Buddy'}
      </button>
    </form>
  )
}
