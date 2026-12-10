import { getPayload } from 'payload'
import configPromise from '@payload-config'

const config = await configPromise
const payload = await getPayload({ config })

const customer = await payload.findByID({ collection: 'users', id: 1, overrideAccess: true, depth: 0 })
const trainer = await payload.find({
  collection: 'trainers',
  overrideAccess: false,
  limit: 1,
  depth: 1,
})

if (!trainer.docs[0]) throw new Error('Tidak ada trainer tersedia')

const chosenTrainer = trainer.docs[0]
const services = (chosenTrainer.services ?? []).filter((service) => typeof service === 'object')
if (services.length === 0) throw new Error('Trainer tidak memiliki layanan')

const slots = await payload.find({
  collection: 'availability',
  overrideAccess: false,
  limit: 1,
  depth: 0,
  where: {
    and: [
      { trainer: { equals: chosenTrainer.id } },
      { available: { equals: true } },
      { startAt: { greater_than: new Date().toISOString() } },
    ],
  },
})

if (!slots.docs[0]) throw new Error('Tidak ada slot tersedia untuk trainer')

const slot = slots.docs[0]
const service = services[0]

const booking = await payload.create({
  collection: 'bookings',
  overrideAccess: false,
  user: customer,
  data: {
    trainer: chosenTrainer.id,
    service: service.id,
    availability: slot.id,
    address: 'Jl. Test No. 10, Jakarta Selatan',
    notes: 'Booking otomatis untuk pengujian sistem.',
    price: chosenTrainer.price,
  },
})

const reservedSlot = await payload.findByID({
  collection: 'availability',
  id: slot.id,
  overrideAccess: true,
  depth: 0,
})

console.log(JSON.stringify({
  bookingId: booking.id,
  reference: booking.reference,
  trainer: chosenTrainer.name,
  slotId: slot.id,
  scheduledAt: booking.scheduledAt,
  slotAvailableAfterBooking: reservedSlot.available,
}))
