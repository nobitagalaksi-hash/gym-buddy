import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Calendar, Check, Pin, Star } from '@/components/Icons'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { findBySlug, getPayloadClient } from '@/lib/payload'

export default async function TrainerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const trainer = await findBySlug('trainers', slug, { depth: 2 })
  if (!trainer) notFound()

  const payload = await getPayloadClient()
  const { docs: slots } = await payload.find({
    collection: 'availability',
    overrideAccess: false,
    where: {
      and: [
        { trainer: { equals: trainer.id } },
        { available: { equals: true } },
        { startAt: { greater_than: new Date().toISOString() } },
      ],
    },
    sort: 'startAt',
    limit: 6,
  })
  const photo = typeof trainer.photo === 'object' ? trainer.photo : null

  return (
    <>
      <SiteHeader />
      <main className="page-shell py-10 sm:py-16">
        <Link
          href="/trainers"
          className="text-sm font-semibold text-[#64705f] hover:text-[#42543d]"
        >
          ← Kembali ke daftar trainer
        </Link>
        <div className="mt-7 grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <section className="relative min-h-[520px] overflow-hidden rounded-[2rem] bg-[#e8e5dd] lg:sticky lg:top-28 lg:h-[calc(100vh-9rem)]">
            {photo?.url ? (
              <Image
                src={photo.url}
                alt={photo.alt || `Foto ${trainer.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-top"
              />
            ) : null}
            <div className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-[#50634a] backdrop-blur">
              Home visit · {trainer.serviceArea}
            </div>
          </section>

          <div className="py-2 lg:px-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f0e2] px-3 py-1.5 text-xs font-semibold text-[#4a6645]">
              <Check className="size-3.5" /> Trainer terverifikasi
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-[-0.05em] sm:text-6xl">
              {trainer.name}
            </h1>
            <p className="mt-3 text-lg text-[#687068]">{trainer.specialty}</p>
            <div className="mt-5 flex flex-wrap gap-5 text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Star className="size-4 text-[#e5a11b]" />
                {Number(trainer.rating ?? 0).toFixed(1)}
                <span className="font-normal text-[#787d75]">
                  ({trainer.reviewCount ?? 0} ulasan)
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#687068]">
                <Pin className="size-4" /> {trainer.city}
              </span>
            </div>

            <div className="my-8 h-px bg-[#e3ded5]" />
            <p className="text-sm font-bold uppercase tracking-[.16em] text-[#7b8477]">
              Tentang trainer
            </p>
            <p className="mt-4 leading-8 text-[#5f665d]">{trainer.bio}</p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#f2f1eb] p-4">
                <p className="text-2xl font-bold">{trainer.experienceYears}+</p>
                <p className="mt-1 text-xs text-[#747a72]">Tahun pengalaman</p>
              </div>
              <div className="rounded-2xl bg-[#f2f1eb] p-4">
                <p className="text-2xl font-bold">100%</p>
                <p className="mt-1 text-xs text-[#747a72]">Terverifikasi</p>
              </div>
              <div className="rounded-2xl bg-[#f2f1eb] p-4">
                <p className="text-2xl font-bold">{slots.length}</p>
                <p className="mt-1 text-xs text-[#747a72]">Slot terdekat</p>
              </div>
            </div>

            <div className="mt-9 rounded-[1.75rem] border border-[#dfdbd2] bg-white p-6 shadow-[0_14px_50px_rgba(46,54,44,.07)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-[#727870]">Tarif per sesi</p>
                  <p className="mt-1 text-2xl font-bold">
                    Rp {trainer.price.toLocaleString('id-ID')}
                  </p>
                </div>
                <Calendar className="size-7 text-[#63795a]" />
              </div>
              <Link href={`/booking/${trainer.slug}`} className="btn-primary mt-5 w-full px-7 py-4">
                Pilih jadwal & booking
              </Link>
              <p className="mt-4 text-center text-xs leading-5 text-[#83877f]">
                Pembayaran dilakukan langsung kepada trainer setelah sesi.
              </p>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
