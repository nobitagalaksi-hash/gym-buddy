import Link from 'next/link'
import { Brand } from '@/components/Brand'

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e6e1d8] bg-[#252b25] text-white">
      <div className="page-shell grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Brand inverse />
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
            Pendamping kebugaran personal yang datang ke rumahmu. Lebih nyaman, aman, dan sesuai
            ritmemu.
          </p>
        </div>
        <div>
          <h3 className="font-semibold">Jelajahi</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/65">
            <Link href="/trainers">Cari Trainer</Link>
            <Link href="/#services">Layanan</Link>
            <Link href="/#about">Tentang Kami</Link>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Butuh bantuan?</h3>
          <p className="mt-4 text-sm leading-7 text-white/65">
            Senin–Sabtu, 08.00–20.00 WIB
            <br />
            hello@gymbuddy.id
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/45">
        © 2026 Gym Buddy. Bergerak lebih baik, bersama.
      </div>
    </footer>
  )
}
