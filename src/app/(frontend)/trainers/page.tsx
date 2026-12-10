import { connection } from 'next/server'
import { Search } from '@/components/Icons'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { TrainerCard } from '@/components/TrainerCard'
import { getPayloadClient } from '@/lib/payload'
import type { Where } from 'payload'
import type { Trainer } from '@/payload-types'

export default async function TrainersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; city?: string; specialty?: string; level?: string }>
}) {
  await connection()
  const { q = '', city = '', specialty = '', level = '' } = await searchParams

  let trainers: Trainer[] = []
  let trainerCount = 0

  try {
    const payload = await getPayloadClient()
    const conditions: Where[] = [{ verificationStatus: { equals: 'verified' } }]

    if (q) {
      conditions.push({
        or: [{ name: { contains: q } }, { specialty: { contains: q } }, { bio: { contains: q } }],
      })
    }
    if (city) conditions.push({ city: { equals: city } })
    if (specialty) conditions.push({ specialty: { contains: specialty } })
    if (level) conditions.push({ level: { equals: level } })

    const result = await payload.find({
      collection: 'trainers',
      overrideAccess: false,
      depth: 1,
      limit: 24,
      sort: '-rating',
      where: { and: conditions },
    })
    trainers = result.docs
    trainerCount = result.totalDocs
  } catch (error) {
    console.error('Tidak dapat memuat daftar trainer:', error)
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-[#e8e3da] bg-[#eff0e8]">
          <div className="page-shell py-16 sm:py-20">
            <p className="eyebrow">Trainer terverifikasi</p>
            <div className="mt-5 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <h1 className="text-4xl font-bold tracking-[-0.05em] sm:text-6xl">
                  Temukan trainer
                  <span className="block font-serif font-normal italic text-[#6d8066]">
                    yang tepat untukmu.
                  </span>
                </h1>
                <p className="mt-5 max-w-xl leading-7 text-[#686e66]">
                  Bandingkan spesialisasi, pengalaman, lokasi, dan tarif dalam satu tempat.
                </p>
              </div>
              <span className="rounded-full border border-[#d6dace] bg-white/70 px-4 py-2 text-sm font-semibold text-[#596555]">
                {trainerCount} trainer tersedia
              </span>
            </div>
          </div>
        </section>

        <section className="page-shell py-10 sm:py-14">
          <form
            action="/trainers"
            method="get"
            className="grid gap-3 rounded-2xl border border-[#e4dfd6] bg-white p-3 shadow-[0_12px_40px_rgba(43,50,40,.06)] md:grid-cols-[1.5fr_1fr_1fr_1fr_auto]"
          >
            <label className="relative">
              <span className="sr-only">Cari trainer</span>
              <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#7d827a]" />
              <input
                className="form-input border-0 bg-[#f7f6f1] pl-12"
                name="q"
                defaultValue={q}
                placeholder="Nama atau keahlian trainer"
              />
            </label>
            <label>
              <span className="sr-only">Lokasi</span>
              <select className="form-input border-0 bg-[#f7f6f1]" name="city" defaultValue={city}>
                <option value="">Semua lokasi</option>
                <option value="Jakarta Selatan">Jakarta Selatan</option>
                <option value="Jakarta Pusat">Jakarta Pusat</option>
                <option value="Tangerang Selatan">Tangerang Selatan</option>
              </select>
            </label>
            <label>
              <span className="sr-only">Spesialisasi</span>
              <select
                className="form-input border-0 bg-[#f7f6f1]"
                name="specialty"
                defaultValue={specialty}
              >
                <option value="">Semua spesialisasi</option>
                <option value="Strength">Strength</option>
                <option value="Pilates">Pilates & Yoga</option>
                <option value="Weight">Weight Management</option>
                <option value="Mobility">Mobility</option>
              </select>
            </label>
            <label>
              <span className="sr-only">Tingkat</span>
              <select className="form-input border-0 bg-[#f7f6f1]" name="level" defaultValue={level}>
                <option value="">Semua tingkat</option>
                <option value="junior">Junior</option>
                <option value="professional">Professional</option>
                <option value="senior">Senior</option>
              </select>
            </label>
            <button className="btn-primary min-h-13 px-7" type="submit">
              Cari
            </button>
          </form>

          {trainers.length > 0 ? (
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {trainers.map((trainer) => (
                <TrainerCard
                  key={trainer.id}
                  trainer={{
                    name: trainer.name,
                    slug: trainer.slug,
                    specialty: trainer.specialty,
                    city: trainer.city,
                    price: trainer.price,
                    rating: trainer.rating ?? 0,
                    reviewCount: trainer.reviewCount ?? 0,
                    level: trainer.level,
                    photo: typeof trainer.photo === 'object' ? trainer.photo : null,
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-[2rem] border border-dashed border-[#d7d2c8] bg-[#f8f6f1] px-6 py-20 text-center">
              <h2 className="text-xl font-bold">Belum ada trainer yang cocok</h2>
              <p className="mt-2 text-sm text-[#777c74]">
                Coba ubah kata kunci atau perluas pilihan lokasi.
              </p>
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
