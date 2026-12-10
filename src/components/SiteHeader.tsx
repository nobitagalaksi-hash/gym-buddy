import Link from 'next/link'
import { Brand } from '@/components/Brand'
import { appAuth } from '@/lib/app-auth'
import { logoutAction } from '@/app/(frontend)/auth/actions'

export async function SiteHeader() {
  const user = await appAuth.currentUser()

  return (
    <header className="sticky top-0 z-40 border-b border-[#e8e4dc] bg-[#fffdf9]/95 backdrop-blur">
      <div className="page-shell flex h-20 items-center justify-between gap-6">
        <Brand />
        <nav
          className="hidden items-center gap-7 text-sm font-medium text-[#575b55] md:flex"
          aria-label="Main navigation"
        >
          <Link className="nav-link" href="/">
            Beranda
          </Link>
          <Link className="nav-link" href="/trainers">
            Cari Trainer
          </Link>
          <Link className="nav-link" href="/#services">
            Layanan
          </Link>
          <Link className="nav-link" href="/#about">
            Tentang
          </Link>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {!user ? (
            <>
              <Link className="btn-secondary px-5 py-2.5" href="/login">
                Masuk
              </Link>
              <Link className="btn-primary px-5 py-2.5" href="/trainers">
                Mulai Sekarang
              </Link>
            </>
          ) : (
            <>
              <Link className="btn-secondary px-5 py-2.5" href="/dashboard">
                Dashboard
              </Link>
              <form action={logoutAction}>
                <button type="submit" className="btn-primary px-5 py-2.5">
                  Keluar
                </button>
              </form>
            </>
          )}
        </div>
        <details className="relative md:hidden">
          <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-[#ddd8cf]">
            <span className="sr-only">Buka menu</span>
            <span className="space-y-1.5">
              <i className="block h-0.5 w-5 bg-[#30342f]" />
              <i className="block h-0.5 w-5 bg-[#30342f]" />
              <i className="block h-0.5 w-5 bg-[#30342f]" />
            </span>
          </summary>
          <nav className="absolute right-0 top-14 flex w-56 flex-col gap-1 rounded-2xl border border-[#e8e4dc] bg-white p-3 text-sm font-medium shadow-xl">
            <Link className="rounded-xl px-4 py-3 hover:bg-[#f4f3ed]" href="/">
              Beranda
            </Link>
            <Link className="rounded-xl px-4 py-3 hover:bg-[#f4f3ed]" href="/trainers">
              Cari Trainer
            </Link>
            {!user ? (
              <Link className="rounded-xl px-4 py-3 hover:bg-[#f4f3ed]" href="/login">
                Masuk / Daftar
              </Link>
            ) : (
              <>
                <Link className="rounded-xl px-4 py-3 hover:bg-[#f4f3ed]" href="/dashboard">
                  Dashboard
                </Link>
                <form action={logoutAction}>
                  <button
                    type="submit"
                    className="rounded-xl px-4 py-3 text-left hover:bg-[#f4f3ed] w-full"
                  >
                    Keluar
                  </button>
                </form>
              </>
            )}
          </nav>
        </details>
      </div>
    </header>
  )
}
