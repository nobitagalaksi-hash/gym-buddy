import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, Pin, Star } from '@/components/Icons'

type TrainerCardProps = {
  trainer: {
    name: string
    slug: string
    specialty: string
    city: string
    price: number
    rating: number
    reviewCount: number
    level?: 'professional' | 'senior' | 'junior' | null
    photo?: { url?: string | null; alt?: string | null } | null
  }
}

export function TrainerCard({ trainer }: TrainerCardProps) {
  const photoUrl = trainer.photo?.url

  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-[#e6e1d8] bg-white shadow-[0_14px_40px_rgba(46,53,44,.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(46,53,44,.12)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#e8e5dd]">
        {photoUrl ? (
          <Image
            src={photoUrl}
            alt={trainer.photo?.alt || `Foto ${trainer.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full place-items-center text-sm text-[#7b8078]">
            Foto segera hadir
          </div>
        )}
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#486143] shadow-sm backdrop-blur">
          <Check className="size-3.5" /> Terverifikasi
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold tracking-[-0.02em]">{trainer.name}</h2>
            <p className="mt-1 text-sm text-[#747870]">{trainer.specialty}</p>
            {trainer.level ? (
              <p className="mt-1 text-xs font-semibold capitalize text-[#647b5b]">
                {trainer.level}
              </p>
            ) : null}
          </div>
          <div className="flex items-center gap-1 text-sm font-semibold">
            <Star className="size-4 text-[#e6a21a]" />
            {Number(trainer.rating).toFixed(1)}
          </div>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-[#747870]">
          <Pin className="size-4" /> {trainer.city} · {trainer.reviewCount} ulasan
        </p>
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#efebe4] pt-4">
          <div>
            <span className="text-xs text-[#7b8078]">Mulai dari</span>
            <p className="font-bold">
              Rp {trainer.price.toLocaleString('id-ID')}
              <span className="text-xs font-normal text-[#7b8078]">/sesi</span>
            </p>
          </div>
          <Link
            href={`/trainers/${trainer.slug}`}
            className="inline-flex size-11 items-center justify-center rounded-full bg-[#647b5b] text-white transition hover:bg-[#506648]"
            aria-label={`Lihat profil ${trainer.name}`}
          >
            <ArrowRight />
          </Link>
        </div>
      </div>
    </article>
  )
}
