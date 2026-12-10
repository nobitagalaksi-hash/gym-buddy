import { getPayload } from 'payload'
import configPromise from '@payload-config'

const config = await configPromise
const payload = await getPayload({ config })

const firstNames = [
  'Aulia', 'Bagas', 'Citra', 'Dimas', 'Eka', 'Fajar', 'Gita', 'Hana', 'Indra', 'Joko',
  'Karina', 'Lukman', 'Maya', 'Nanda', 'Oscar', 'Putri', 'Raka', 'Salsa', 'Tegar', 'Via',
]

const lastNames = [
  'Pratama', 'Saputra', 'Wijaya', 'Rahman', 'Lestari', 'Putri', 'Setiawan', 'Nugraha',
  'Mahendra', 'Kusuma', 'Permana', 'Aditya', 'Santoso', 'Hidayat', 'Wibowo', 'Ramadhan',
]

const specialties = [
  { name: 'Strength', category: 'strength', slug: 'strength-conditioning', specialty: 'Strength' },
  { name: 'Pilates & Yoga', category: 'pilates-yoga', slug: 'pilates-yoga', specialty: 'Pilates' },
  { name: 'Weight Management', category: 'weight-loss', slug: 'weight-management', specialty: 'Weight' },
  { name: 'Mobility', category: 'mobility', slug: 'mobility', specialty: 'Mobility' },
] as const

const cities = ['Jakarta Selatan', 'Jakarta Pusat', 'Tangerang Selatan', 'Jakarta Barat', 'Jakarta Timur']

const photoUrls = [
  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=900&q=85',
]

const existingServices = await payload.find({ collection: 'services', limit: 100, overrideAccess: true })
const serviceByCategory = new Map(existingServices.docs.map((service) => [service.category, service]))

for (const item of specialties) {
  if (!serviceByCategory.has(item.category)) {
    const created = await payload.create({
      collection: 'services',
      overrideAccess: true,
      data: {
        name: item.name,
        slug: item.slug,
        category: item.category,
        description: `Layanan ${item.name} dengan program personal dan aman.`,
        active: true,
      },
    })
    serviceByCategory.set(item.category, created)
  }
}

const existingMedia = await payload.find({ collection: 'media', limit: 100, overrideAccess: true })
const mediaIds: number[] = existingMedia.docs.map((doc) => doc.id)

if (mediaIds.length < 4) {
  for (let index = mediaIds.length; index < photoUrls.length; index++) {
    const response = await fetch(photoUrls[index])
    if (!response.ok) throw new Error(`Gagal mengambil foto seed: ${response.status}`)

    const arrayBuffer = await response.arrayBuffer()
    const data = Buffer.from(arrayBuffer)
    const created = await payload.create({
      collection: 'media',
      overrideAccess: true,
      data: { alt: `Foto trainer ${index + 1}` },
      file: {
        data,
        name: `trainer-seed-${index + 1}.jpg`,
        mimetype: 'image/jpeg',
        size: data.length,
      },
    })
    mediaIds.push(created.id)
  }
}

const existingTrainerCount = await payload.count({ collection: 'trainers', overrideAccess: true })
if (existingTrainerCount.totalDocs > 0) {
  console.log(JSON.stringify({ alreadySeeded: existingTrainerCount.totalDocs, added: 0 }))
  process.exit(0)
}

const trainers = []

for (let index = 0; index < 200; index++) {
  const level = (index < 50 ? 'professional' : index < 120 ? 'senior' : 'junior') as
    | 'professional'
    | 'senior'
    | 'junior'
  const specialtyIndex = index % specialties.length
  const specialty = specialties[specialtyIndex]
  const service = serviceByCategory.get(specialty.category)
  if (!service) throw new Error(`Service tidak ditemukan: ${specialty.category}`)

  const firstName = firstNames[index % firstNames.length]
  const lastName = lastNames[Math.floor(index / firstNames.length) % lastNames.length]
  const name = `${firstName} ${lastName}`
  const slug = `${firstName}-${lastName}-${index + 1}`.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const city = cities[index % cities.length]
  const experienceYears = level === 'professional'
    ? 8 + (index % 8)
    : level === 'senior'
      ? 4 + (index % 6)
      : 1 + (index % 4)
  const price = level === 'professional'
    ? 150000 + (index % 16) * 5000
    : level === 'senior'
      ? 100000 + (index % 11) * 5000
      : 50000 + (index % 11) * 5000

  trainers.push({
    data: {
      name,
      slug,
      photo: mediaIds[index % mediaIds.length],
      specialty: specialty.specialty,
      level,
      services: [service.id],
      bio: `${name} adalah trainer ${level} berpengalaman dalam ${specialty.name.toLowerCase()} dengan pendekatan personal dan aman.`,
      experienceYears,
      price,
      city,
      serviceArea: city,
      rating: Number((4.2 + ((index * 7) % 8) / 10).toFixed(1)),
      reviewCount: 15 + ((index * 11) % 180),
      verificationStatus: 'verified' as const,
      certifications: [
        { name: level === 'professional' ? 'Certified Professional Trainer' : level === 'senior' ? 'Senior Fitness Certification' : 'Junior Fitness Certification' },
      ],
    },
  })
}

let created = 0
for (const trainer of trainers) {
  await payload.create({
    collection: 'trainers',
    overrideAccess: true,
    data: trainer.data,
  })
  created++
}

console.log(JSON.stringify({
  services: serviceByCategory.size,
  media: mediaIds.length,
  existingTrainers: existingTrainerCount.totalDocs,
  created,
}))
