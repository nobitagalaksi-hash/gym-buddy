import Link from 'next/link'
import { Brand } from '@/components/Brand'
import { LoginForm, RegisterForm } from '@/app/(frontend)/auth/AuthForms'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; registered?: string }>
}) {
  const { mode, registered } = await searchParams
  const isRegister = mode === 'register'
  const registrationSuccess = registered === '1'

  return (
    <main className="grid min-h-screen lg:grid-cols-[.85fr_1.15fr]">
      <section className="relative hidden overflow-hidden bg-[#596c52] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Brand />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-white/60">
            Ruang gerakmu
          </p>
          <h1 className="mt-6 max-w-xl text-6xl font-bold leading-[1.02] tracking-[-0.06em]">
            Kesehatan adalah perjalanan yang lebih baik bersama.
          </h1>
          <p className="mt-6 max-w-md leading-8 text-white/70">
            Kelola jadwal, booking, dan progres latihanmu dalam satu tempat.
          </p>
        </div>
        <p className="relative z-10 text-xs text-white/50">
          Home visit personal training · Jakarta dan sekitarnya
        </p>
        <span className="absolute -right-32 -top-32 size-[430px] rounded-full border-[80px] border-white/5" />
        <span className="absolute -bottom-52 -left-24 size-[500px] rounded-full border-[90px] border-white/5" />
      </section>
      <section className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-xl">
          <div className="lg:hidden">
            <Brand />
          </div>
          <div className="mt-10 flex rounded-full bg-[#efeee8] p-1">
            <Link
              href="/login"
              className={`flex-1 rounded-full px-4 py-3 text-center text-sm font-semibold ${!isRegister ? 'bg-white shadow-sm' : 'text-[#777c74]'}`}
            >
              Masuk
            </Link>
            <Link
              href="/login?mode=register"
              className={`flex-1 rounded-full px-4 py-3 text-center text-sm font-semibold ${isRegister ? 'bg-white shadow-sm' : 'text-[#777c74]'}`}
            >
              Daftar
            </Link>
          </div>
          {registrationSuccess ? (
            <div className="mt-6 rounded-xl border border-[#cddac5] bg-[#eff5eb] px-4 py-3 text-sm font-semibold text-[#4e6547]">
              Akun berhasil dibuat. Silakan masuk dengan email dan password Anda.
            </div>
          ) : null}
          <div className="mt-9">
            <p className="eyebrow">{isRegister ? 'Akun baru' : 'Selamat datang'}</p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
              {isRegister ? 'Mulai perjalanan sehatmu.' : 'Masuk ke Gym Buddy.'}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#737970]">
              {isRegister
                ? 'Daftar sebagai customer atau trainer. Akun trainer akan melalui proses verifikasi.'
                : 'Gunakan email dan password yang sudah terdaftar.'}
            </p>
          </div>
          <div className="mt-8">
            {isRegister ? <RegisterForm /> : <LoginForm registered={registrationSuccess} />}
          </div>
          <Link href="/" className="mt-8 block text-center text-sm font-semibold text-[#607058]">
            ← Kembali ke beranda
          </Link>
        </div>
      </section>
    </main>
  )
}
