'use client'

import { useActionState } from 'react'
import { createBookingAction, type BookingState } from '@/app/(frontend)/booking/[slug]/actions'
import { Calendar, Pin } from '@/components/Icons'

type Slot = { id: string; startAt: string; endAt: string }
type Service = { id: string; name: string }

export function BookingForm({
  trainerId,
  slots,
  services,
  defaultAddress,
}: {
  trainerId: string
  slots: Slot[]
  services: Service[]
  defaultAddress?: string | null
}) {
  const initialState: BookingState = {}
  const [state, action, pending] = useActionState(createBookingAction, initialState)

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="trainer" value={trainerId} />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-label">
          Layanan
          <select className="form-input" name="service" required>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
          </select>
        </label>
        <label className="form-label">
          <span className="flex items-center gap-2">
            <Calendar className="size-4 text-[#64795d]" /> Tanggal & waktu
          </span>
          <select className="form-input" name="availability" required disabled={slots.length === 0}>
            <option value="">{slots.length === 0 ? 'Belum ada jadwal tersedia' : 'Pilih slot tersedia'}</option>
            {slots.map((slot) => (
              <option key={slot.id} value={slot.id}>
                {new Intl.DateTimeFormat('id-ID', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                  timeZone: 'Asia/Jakarta',
                }).format(new Date(slot.startAt))}
              </option>
            ))}
          </select>
          {slots.length === 0 ? (
            <span className="mt-2 block text-xs leading-5 text-[#9a5d55]">
              Trainer ini belum memiliki jadwal. Silakan pilih trainer lain.
            </span>
          ) : null}
        </label>
      </div>
      <label className="form-label">
        <span className="flex items-center gap-2">
          <Pin className="size-4 text-[#64795d]" /> Alamat home visit
        </span>
        <textarea
          className="form-input min-h-24 resize-y"
          name="address"
          defaultValue={defaultAddress ?? ''}
          placeholder="Nama jalan, nomor rumah, kelurahan, dan patokan"
          required
        />
      </label>
      <label className="form-label">
        Catatan untuk trainer
        <textarea
          className="form-input min-h-24 resize-y"
          name="notes"
          placeholder="Contoh: saya pemula dan ingin fokus memperbaiki postur."
        />
      </label>
      {state.error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>
      ) : null}
      <button
        className="btn-primary w-full px-7 py-4 disabled:opacity-60"
        type="submit"
        disabled={pending || slots.length === 0}
      >
        {pending ? 'Mengirim permintaan...' : 'Kirim permintaan booking'}
      </button>
    </form>
  )
}
