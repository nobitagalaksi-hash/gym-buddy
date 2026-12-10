import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Calendar, Check, Pin, Star, User } from '@/components/Icons'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'

const benefits = [
  {
    number: '01',
    title: 'Trainer terverifikasi',
    body: 'Profil dan kualifikasi diperiksa agar kamu berlatih dengan tenang.',
  },
  {
    number: '02',
    title: 'Datang ke rumahmu',
    body: 'Hemat waktu perjalanan. Trainer hadir di lokasi yang kamu pilih.',
  },
  {
    number: '03',
    title: 'Program personal',
    body: 'Latihan disesuaikan dengan level, tujuan, dan kondisi tubuhmu.',
  },
]

const serviceCards = [
  {
    title: 'Strength & Conditioning',
    body: 'Bangun kekuatan secara aman',
    number: '01',
    image: '/images/services/strength.jpg',
    alt: 'Trainer mendampingi latihan strength di rumah',
    specialty: 'Strength',
  },
  {
    title: 'Pilates & Yoga',
    body: 'Fokus pada postur dan fleksibilitas',
    number: '02',
    image: '/images/services/pilates.jpg',
    alt: 'Sesi Pilates personal di rumah',
    specialty: 'Pilates',
  },
  {
    title: 'Weight Management',
    body: 'Program aktif untuk tujuanmu',
    number: '03',
    image: '/images/services/weight-management.jpg',
    alt: 'Trainer mendampingi program weight management',
    specialty: 'Weight',
  },
  {
    title: 'Mobility',
    body: 'Gerak lebih nyaman setiap hari',
    number: '04',
    image: '/images/services/mobility.jpg',
    alt: 'Sesi mobility dan peregangan bersama trainer',
    specialty: 'Mobility',
  },
]

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden">
          <div className="page-shell grid min-h-[730px] items-center gap-10 py-14 lg:grid-cols-[.9fr_1.1fr] lg:py-20">
            <div className="relative z-10">
              <p className="eyebrow">
                <span className="size-2 rounded-full bg-[#708969]" />
                Personal training, dibuat lebih dekat
              </p>
              <h1 className="mt-6 max-w-2xl text-[clamp(3.25rem,7vw,6.8rem)] font-bold leading-[.94] tracking-[-0.065em]">
                Sehat mulai
                <span className="block font-serif font-normal italic text-[#708269]">
                  dari rumah.
                </span>
              </h1>
              <p className="mt-7 max-w-lg text-base leading-8 text-[#656b63] sm:text-lg">
                Temukan personal trainer terverifikasi yang memahami tujuanmu. Pilih jadwal, latihan
                di rumah, dan rasakan progres yang nyata.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link className="btn-primary px-7 py-4" href="/trainers">
                  Cari trainer <ArrowRight />
                </Link>
                <Link className="btn-secondary px-7 py-4" href="#how">
                  Lihat cara kerja
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#62685f]">
                <span className="inline-flex items-center gap-2">
                  <Check className="size-4 text-[#647b5b]" /> Tanpa biaya aplikasi
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="size-4 text-[#647b5b]" /> Jadwal fleksibel
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-8 top-14 z-10 hidden rounded-2xl border border-white/60 bg-white/90 p-4 shadow-xl backdrop-blur sm:block">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-[#e6efdf] text-[#566b50]">
                    <Check />
                  </span>
                  <div>
                    <p className="text-xs text-[#747970]">Trainer aktif</p>
                    <p className="font-bold">120+ terverifikasi</p>
                  </div>
                </div>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-[#dedfd7] shadow-[0_30px_80px_rgba(55,65,50,.18)] lg:aspect-[.94]">
                <Image
                  src="/images/gym-buddy-hero.png"
                  alt="Personal trainer Gym Buddy mendampingi latihan di rumah"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1c281b]/70 to-transparent p-7 pt-24 text-white">
                  <p className="text-sm text-white/75">Sesi selanjutnya</p>
                  <div className="mt-2 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold">Strength Training</p>
                      <p className="mt-1 text-sm text-white/75">Sabtu, 09.00 WIB</p>
                    </div>
                    <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#33402f]">
                      Terkonfirmasi
                    </span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-3 z-10 rounded-2xl border border-white/70 bg-white p-4 shadow-xl sm:right-8">
                <div className="flex items-center gap-3">
                  <span className="flex -space-x-2">
                    {['salsabila-putri', 'rizky-pratama', 'dimas-arianto'].map((name) => (
                      <Image
                        key={name}
                        src={`/images/${name}.png`}
                        alt=""
                        width={38}
                        height={38}
                        className="size-9 rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </span>
                  <div>
                    <p className="flex items-center gap-1 text-sm font-bold">
                      <Star className="size-4 text-[#e6a21a]" /> 4.9
                    </p>
                    <p className="text-xs text-[#777c74]">dari 350+ sesi</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#e9e5dc] bg-white">
          <div className="page-shell grid md:grid-cols-3">
            {benefits.map((item) => (
              <article
                key={item.number}
                className="border-b border-[#ece8e0] px-0 py-9 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
              >
                <span className="text-xs font-bold tracking-[.2em] text-[#879283]">
                  {item.number}
                </span>
                <h2 className="mt-4 text-lg font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#747970]">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="page-shell py-24 sm:py-32">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Pilihan latihan</p>
              <h2 className="section-title mt-5">
                Latihan yang mengikuti
                <span className="block font-serif font-normal italic text-[#6f8068]">
                  ritme hidupmu.
                </span>
              </h2>
            </div>
            <Link className="text-link" href="/trainers">
              Lihat semua trainer <ArrowRight />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {serviceCards.map((service) => (
              <Link
                href={`/trainers?specialty=${encodeURIComponent(service.specialty)}`}
                key={service.title}
                className="group block overflow-hidden rounded-[1.75rem] border border-[#e4e0d7] bg-[#f8f6f0] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(46,53,44,.14)]"
                aria-label={`Cari trainer ${service.title}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e4e4dc]">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/10" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold tracking-[.18em] text-[#4f594c] backdrop-blur">
                    {service.number}
                  </span>
                  <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/90 text-[#313730] shadow-sm backdrop-blur transition group-hover:translate-x-0.5">
                    <ArrowRight />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold tracking-[-0.03em]">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#777d74]">{service.body}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="how" className="bg-[#e9e9df] py-24 sm:py-32">
          <div className="page-shell grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="eyebrow">Cara kerja</p>
              <h2 className="section-title mt-5">Tiga langkah menuju sesi pertamamu.</h2>
              <p className="mt-6 max-w-md leading-8 text-[#687067]">
                Prosesnya sederhana. Kamu fokus pada tujuan, kami bantu menemukan pendamping yang
                tepat.
              </p>
            </div>
            <div className="space-y-4">
              {[
                [SearchIcon, 'Temukan trainer', 'Cari berdasarkan kebutuhan, lokasi, dan budget.'],
                [
                  Calendar,
                  'Pilih jadwal',
                  'Lihat slot yang tersedia dan kirim permintaan booking.',
                ],
                [User, 'Mulai latihan', 'Trainer datang ke rumahmu sesuai jadwal yang disepakati.'],
              ].map(([Icon, title, body], index) => {
                const StepIcon = Icon as typeof Calendar
                return (
                  <div
                    key={String(title)}
                    className="grid gap-5 rounded-2xl bg-white/75 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center"
                  >
                    <span className="grid size-12 place-items-center rounded-full bg-[#63795a] text-white">
                      <StepIcon />
                    </span>
                    <div>
                      <h3 className="font-bold">{String(title)}</h3>
                      <p className="mt-1 text-sm text-[#6d736b]">{String(body)}</p>
                    </div>
                    <span className="text-xs font-bold tracking-[.2em] text-[#8b9187]">
                      0{index + 1}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section id="about" className="page-shell py-24 sm:py-32">
          <div className="overflow-hidden rounded-[2.25rem] bg-[#607257] px-7 py-14 text-white sm:px-14 lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.22em] text-white/65">
                Mulai hari ini
              </p>
              <h2 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.05em] sm:text-6xl">
                Ruang terbaik untuk bergerak bisa jadi rumahmu sendiri.
              </h2>
            </div>
            <Link
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-[#42513e] lg:mt-0"
              href="/trainers"
            >
              Temukan buddy-mu <ArrowRight />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </svg>
  )
}
