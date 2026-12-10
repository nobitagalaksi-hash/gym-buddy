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

  if (!trainerId) return { error: 'Trainer tidak ditemukan.' }
  if (!serviceId) return { error: 'Pilih layanan terlebih dahulu.' }
  if (!availabilityId) return { error: 'Pilih tanggal dan waktu yang tersedia.' }
  if (address.length < 8) return { error: 'Lengkapi alamat home visit terlebih dahulu.' }

  const payload = await getPayloadClient()
  try {
    const trainer = await payload.findByID({
      collection: 'trainers',
      id: trainerId,
      overrideAccess: false,
      user,
      depth: 0,
    })
    const slot = await payload.findByID({
      collection: 'availability',
      id: availabilityId,
      overrideAccess: true,
      depth: 0,
    })
    const slotTrainerId = typeof slot.trainer === 'object' ? slot.trainer.id : slot.trainer
    if (!slot.available || String(slotTrainerId) !== String(trainerId)) {
      return { error: 'Tanggal atau waktu tidak tersedia. Pilih slot lain.' }
    }
    if (new Date(slot.startAt).getTime() <= Date.now()) {
      return { error: 'Tanggal yang dipilih sudah lewat. Pilih jadwal berikutnya.' }
    }
    await payload.create({
      collection: 'bookings',
      overrideAccess: false,
      user,
      data: {
        trainer: Number(trainerId),
        service: Number(serviceId),
        availability: Number(availabilityId),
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
