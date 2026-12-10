import { getPayload } from 'payload'
import configPromise from '@payload-config'

const config = await configPromise
const payload = await getPayload({ config })

const existing = await payload.count({ collection: 'availability', overrideAccess: true })
if (existing.totalDocs > 0) {
  console.log(JSON.stringify({ alreadySeeded: existing.totalDocs, created: 0 }))
  process.exit(0)
}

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
  for (let day = 1; day <= 8; day++) {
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
