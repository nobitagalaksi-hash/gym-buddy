import { getPayload } from 'payload'
import configPromise from '@payload-config'

const config = await configPromise
const payload = await getPayload({ config })

const trainers = await payload.find({
  collection: 'trainers',
  overrideAccess: true,
  limit: 1000,
  depth: 0,
})

let updated = 0

for (const trainer of trainers.docs) {
  const price =
    trainer.level === 'professional'
      ? 187500
      : trainer.level === 'senior'
      ? 125000
      : 80000

  await payload.update({
    collection: 'trainers',
    overrideAccess: true,
    id: trainer.id,
    data: { price },
  })
  updated++
}

console.log(JSON.stringify({ updated, total: trainers.totalDocs }))
