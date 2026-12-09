import Image from 'next/image'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { BookingForm } from '@/app/(frontend)/booking/[slug]/BookingForm'
import { Check, Star } from '@/components/Icons'
import { SiteHeader } from '@/components/SiteHeader'
import { appAuth } from '@/lib/app-auth'
import { findBySlug, getPayloadClient } from '@/lib/payload'

export default async function BookingPage({ params }: { params: Promise<{ slug: string }> }) {
  const user = await appAuth.currentUser()
  if (!user) redirect('/login')

  const { slug } = await params
  const trainer = await findBySlug('trainers', slug, { depth: 2 })
  if (!trainer) notFound()

  const payload = await getPayloadClient()
  const { docs: slots } = await payload.find({
    collection: 'availability',
    overrideAccess: false,
    user,
    where: {
      and: [
        { trainer: { equals: trainer.id } },
        { available: { equals: true } },
        { startAt: { greater_than: new Date().toISOString() } },
      ],
    },
    sort: 'startAt',
    limit: 12,
  })
  const services = (trainer.services ?? [])
    .filter((service) => typeof service === 'object')
    .map((service) => ({ id: String(service.id), name: service.name }))
  const photo = typeof trainer.photo === 'object' ? trainer.photo : null

  return (
    <>
      <SiteHeader />
      <main className="page-shell py-10 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href={`/trainers/${trainer.slug}`}
              className="text-sm font-semibold text-[#65715f]"
            >
              ← Kembali ke profil
            </Link>
            <h1 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">
              Permintaan booking
            </h1>
          </div>
          <span className="rounded-full bg-[#edf2e8] px-4 py-2 text-xs font-semibold text-[#52664c]">
            Langkah 1 dari 1
          </span>
        </div>

        <div className="mt-9 grid gap-8 lg:grid-cols-[1.25fr_.75fr]">
          <section className="rounded-[2rem] border border-[#e1ddd4] bg-white p-6 shadow-[0_15px_50px_rgba(43,51,40,.06)] sm:p-9">
            <h2 className="text-xl font-bold">Detail sesi</h2>
            <p className="mt-2 text-sm leading-6 text-[#777d74]">
              Pilih jadwal yang tersedia dan masukkan alamat lengkapmu.
            </p>
            <div className="mt-8">
              <BookingForm
                trainerId={String(trainer.id)}
                slots={slots.map((slot) => ({
                  id: String(slot.id),
                  startAt: slot.startAt,
                  endAt: slot.endAt,
                }))}
                services={services}
                defaultAddress={user.address}
              />
            </div>
          </section>

          <aside className="h-fit rounded-[2rem] bg-[#f0f0e8] p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#7c8677]">Ringkasan</p>
            <div className="mt-6 flex items-center gap-4">
              <div className="relative size-20 overflow-hidden rounded-2xl bg-[#dddcd4]">
                {photo?.url ? (
                  <Image
                    src={photo.url}
                    alt={photo.alt || `Foto ${trainer.name}`}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                ) : null}
              </div>
              <div>
                <p className="font-bold">{trainer.name}</p>
                <p className="mt-1 text-sm text-[#747a72]">{trainer.specialty}</p>
                <p className="mt-2 flex items-center gap-1 text-xs font-semibold">
                  <Star className="size-3.5 text-[#dfa019]" />
                  {Number(trainer.rating ?? 0).toFixed(1)}
                </p>
              </div>
            </div>
            <div className="my-6 h-px bg-[#d9d9d0]" />
            <div className="space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#777d75]">Sesi latihan</span>
                <strong>60 menit</strong>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#777d75]">Model layanan</span>
                <strong>Home visit</strong>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#777d75]">Tarif</span>
                <strong>Rp {trainer.price.toLocaleString('id-ID')}</strong>
              </div>
            </div>
            <div className="mt-7 rounded-2xl bg-white/75 p-4 text-xs leading-6 text-[#687067]">
              <span className="inline-flex items-center gap-1 font-bold text-[#51624c]">
                <Check className="size-3.5" /> Tanpa pembayaran online
              </span>
              <p className="mt-1">
                Pembayaran dilakukan langsung kepada trainer sesuai kesepakatan.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </>
  )
}
