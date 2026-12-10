import { getPayload } from 'payload'
import configPromise from '@payload-config'

const config = await configPromise
const payload = await getPayload({ config })

const trainers = await payload.find({
  collection: 'trainers',
  overrideAccess: true,
  limit: 1000,
  depth: 0,
  where: { verificationStatus: { equals: 'verified' } },
})

let created = 0
const times = [
  { hour: 9, minute: 0 },
  { hour: 13, minute: 0 },
  { hour: 17, minute: 0 },
]

for (const trainer of trainers.docs) {
  const existingSlots = await payload.count({
    collection: 'availability',
    overrideAccess: true,
    where: {
      and: [
        { trainer: { equals: trainer.id } },
        { available: { equals: true } },
        { startAt: { greater_than: new Date().toISOString() } },
      ],
    },
  })

  const missing = Math.max(0, 8 - existingSlots.totalDocs)
  for (let slotIndex = 0; slotIndex < missing; slotIndex++) {
    const day = slotIndex + 1
    const time = times[(day + Number(trainer.id)) % times.length]
    const start = new Date()
    start.setDate(start.getDate() + day)
    start.setHours(time.hour, time.minute, 0, 0)

    const end = new Date(start)
    end.setMinutes(end.getMinutes() + 60)

    await payload.create({
      collection: 'availability',
      overrideAccess: true,
      data: {
        label: `Sesi ${start.toLocaleDateString('id-ID')} ${time.hour.toString().padStart(2, '0')}:00`,
        trainer: trainer.id,
        startAt: start.toISOString(),
        endAt: end.toISOString(),
        available: true,
      },
    })
    created++
  }
}

console.log(JSON.stringify({ trainers: trainers.totalDocs, created }))
