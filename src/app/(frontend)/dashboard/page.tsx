import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Bell, Calendar, Star, User } from '@/components/Icons'
import { Brand } from '@/components/Brand'
import { logoutAction } from '@/app/(frontend)/auth/actions'
import { appAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import { SessionReminder } from '@/components/SessionReminder'

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ booking?: string }>
}) {
  const user = await appAuth.currentUser()
  if (!user) redirect('/login')
  const { booking } = await searchParams
  const payload = await getPayloadClient()
  const { docs: bookings } = await payload.find({
    collection: 'bookings',
    overrideAccess: false,
    user,
    depth: 2,
    sort: '-scheduledAt',
    limit: 20,
  })
  const upcoming = bookings.find((item) => ['pending', 'accepted'].includes(item.status))

  return (
    <main className="min-h-screen bg-[#f5f4ee] lg:grid lg:grid-cols-[270px_1fr]">
      <SessionReminder
        bookings={bookings
          .filter((item) => ['pending', 'accepted'].includes(item.status))
          .map((item) => ({
            id: item.id,
            scheduledAt: item.scheduledAt,
            trainerName:
              typeof item.trainer === 'object' && item.trainer?.name
                ? item.trainer.name
                : 'Trainer',
          }))}
      />
      <aside className="border-b border-[#e1ddd4] bg-white p-6 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
        <Brand compact />
        <nav className="mt-10 grid grid-cols-2 gap-2 text-sm lg:grid-cols-1">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-xl bg-[#e9efdf] px-4 py-3 font-semibold text-[#4c6147]"
          >
            <Calendar /> Dashboard
          </Link>
          <Link
            href="/trainers"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-[#687068] hover:bg-[#f3f2ed]"
          >
            <User /> Cari Trainer
          </Link>
          <span className="flex items-center gap-3 rounded-xl px-4 py-3 text-[#687068]">
            <Star /> Ulasan
          </span>
          <span className="flex items-center gap-3 rounded-xl px-4 py-3 text-[#687068]">
            <Bell /> Notifikasi
          </span>
        </nav>
        <form action={logoutAction} className="mt-6 lg:absolute lg:bottom-7">
          <button className="text-sm font-semibold text-[#7a514d]" type="submit">
            Keluar dari akun
          </button>
        </form>
      </aside>

      <section className="p-5 sm:p-8 lg:p-12">
        <div className="mx-auto max-w-6xl">
          {booking === 'sent' ? (
            <div className="mb-6 rounded-2xl border border-[#cdddc5] bg-[#edf5e8] px-5 py-4 text-sm font-medium text-[#466040]">
              Permintaan booking berhasil dikirim. Trainer akan segera merespons.
            </div>
          ) : null}
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="text-sm text-[#70776e]">Selamat datang kembali,</p>
              <h1 className="mt-1 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                {user.name}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full border border-[#dfdbd3] bg-white">
                <Bell />
              </span>
              <span className="grid size-11 place-items-center rounded-full bg-[#63795a] font-bold text-white">
                {user.name.slice(0, 1).toUpperCase()}
              </span>
            </div>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
            <section className="rounded-[1.75rem] border border-[#e1ddd4] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-bold">Sesi berikutnya</h2>
                {upcoming ? (
                  <span className="rounded-full bg-[#eaf2e3] px-3 py-1.5 text-xs font-semibold capitalize text-[#51694b]">
                    {upcoming.status}
                  </span>
                ) : null}
              </div>
              {upcoming ? (
                <BookingRow booking={upcoming} large />
              ) : (
                <div className="mt-7 rounded-2xl bg-[#f6f5ef] p-7 text-center">
                  <Calendar className="mx-auto size-7 text-[#71806c]" />
                  <p className="mt-3 font-semibold">Belum ada jadwal aktif</p>
                  <p className="mt-1 text-sm text-[#7a8077]">
                    Temukan trainer yang cocok untuk sesi pertamamu.
                  </p>
                  <Link className="btn-primary mt-5 px-6 py-3" href="/trainers">
                    Cari trainer
                  </Link>
                </div>
              )}
            </section>
            <aside className="relative min-h-64 overflow-hidden rounded-[1.75rem] bg-[#607257] p-7 text-white">
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-white/60">
                Gym Buddy note
              </p>
              <h2 className="mt-5 max-w-xs text-3xl font-bold leading-tight tracking-[-0.04em]">
                Konsistensi kecil menciptakan perubahan besar.
              </h2>
              <span className="absolute -bottom-20 -right-16 size-64 rounded-full border-[50px] border-white/10" />
            </aside>
          </div>

          <section className="mt-6 rounded-[1.75rem] border border-[#e1ddd4] bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-bold">Riwayat booking</h2>
              <span className="text-xs text-[#7b8178]">{bookings.length} sesi</span>
            </div>
            {bookings.length > 0 ? (
              <div className="mt-5 divide-y divide-[#ece8e0]">
                {bookings.map((item) => (
                  <BookingRow key={item.id} booking={item} />
                ))}
              </div>
            ) : (
              <p className="mt-5 rounded-xl bg-[#f7f6f1] px-5 py-8 text-center text-sm text-[#7a8077]">
                Riwayat booking akan tampil di sini.
              </p>
            )}
          </section>
        </div>
      </section>
    </main>
  )
}

function BookingRow({
  booking,
  large = false,
}: {
  booking: {
    id: string | number
    status: string
    scheduledAt: string
    trainer:
      | string
      | number
      | {
          name?: string | null
          specialty?: string | null
          photo?: string | number | { url?: string | null; alt?: string | null } | null
        }
  }
  large?: boolean
}) {
  const trainer = typeof booking.trainer === 'object' ? booking.trainer : null
  const photo = trainer && typeof trainer.photo === 'object' ? trainer.photo : null
  return (
    <div className={`flex items-center gap-4 ${large ? 'mt-7' : 'py-5'}`}>
      <div
        className={`relative shrink-0 overflow-hidden rounded-2xl bg-[#e7e5dd] ${large ? 'size-20' : 'size-14'}`}
      >
        {photo?.url ? (
          <Image
            src={photo.url}
            alt={photo.alt || `Foto ${trainer?.name ?? 'trainer'}`}
            fill
            sizes={large ? '80px' : '56px'}
            className="object-cover object-top"
          />
        ) : null}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-bold">{trainer?.name ?? 'Trainer'}</p>
        <p className="mt-1 text-xs text-[#767d74]">
          {new Intl.DateTimeFormat('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Asia/Jakarta',
          }).format(new Date(booking.scheduledAt))}
        </p>
      </div>
      {!large ? (
        <span className="hidden rounded-full bg-[#f1f2ec] px-3 py-1.5 text-xs font-semibold capitalize text-[#64705f] sm:block">
          {booking.status}
        </span>
      ) : null}
    </div>
  )
}
