import { getPayload } from 'payload'
import configPromise from '@payload-config'

const config = await configPromise
const payload = await getPayload({ config })

const ranges = [
  { level: 'junior', price: 80000 },
  { level: 'senior', price: 125000 },
  { level: 'professional', price: 187500 },
] as const

let updated = 0

for (const range of ranges) {
  const result = await payload.update({
    collection: 'trainers',
    overrideAccess: true,
    where: { level: { equals: range.level } },
    data: { price: range.price },
  })
  updated += result.docs.length
}

const total = await payload.count({ collection: 'trainers', overrideAccess: true })
console.log(JSON.stringify({ updated, total: total.totalDocs }))
