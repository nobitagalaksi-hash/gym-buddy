'use server'

import { redirect } from 'next/navigation'
import { appAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'

export type BookingState = { error?: string }

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? '').trim()
}

export async function createBookingAction(
  _state: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const user = await appAuth.currentUser()
  if (!user) return { error: 'Sesi berakhir. Silakan masuk kembali.' }
  if (user.role !== 'customer') {
    return { error: 'Booking hanya dapat dibuat dari akun customer.' }
  }

  const trainerId = value(formData, 'trainer')
  const serviceId = value(formData, 'service')
  const availabilityId = value(formData, 'availability')
  const address = value(formData, 'address')
  const notes = value(formData, 'notes')

  if (!trainerId || !serviceId || !availabilityId || address.length < 8) {
    return { error: 'Lengkapi slot, layanan, dan alamat home visit.' }
  }

  const payload = await getPayloadClient()
  try {
    const trainer = await payload.findByID({
      collection: 'trainers',
      id: trainerId,
      overrideAccess: false,
      user,
      depth: 0,
    })
    await payload.create({
      collection: 'bookings',
      overrideAccess: false,
      user,
      data: {
        trainer: trainerId,
        service: serviceId,
        availability: availabilityId,
        address,
        notes,
        price: trainer.price,
        customer: user.id,
        reference: 'pending',
        scheduledAt: new Date().toISOString(),
        status: 'pending',
      },
    })
  } catch (error) {
    const message =
      error instanceof Error && error.message.includes('Slot')
        ? error.message
        : 'Booking belum dapat dikirim. Coba pilih slot lain.'
    return { error: message }
  }
  redirect('/dashboard?booking=sent')
}
