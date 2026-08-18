import Link from 'next/link'
import { ArrowLeft, Eye, LockKeyhole, Mail, Music2, ShieldCheck } from 'lucide-react'

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-screen bg-[#f4f7f6] text-[#171717] lg:grid-cols-[0.95fr_1.05fr]">
      <section className="flex min-h-screen flex-col justify-between px-4 py-6 sm:px-8 lg:px-12">
        <Link href="/" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#5f6662] transition hover:text-[#171717]">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke landing
        </Link>

        <div className="mx-auto w-full max-w-md py-12">
          <div className="mb-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#171717] text-white">
              <Music2 className="h-6 w-6" />
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight">Login Admin</h1>
            <p className="mt-3 text-[#69716d]">
              Masuk untuk mengelola event, tiket, artis, pesanan, dan verifikasi pembayaran.
            </p>
          </div>

          <form className="space-y-4 rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
            <label className="block">
              <span className="text-sm font-semibold">Email</span>
              <span className="mt-2 flex items-center gap-3 rounded-lg border border-black/10 px-3 py-3">
                <Mail className="h-4 w-4 text-[#69716d]" />
                <input
                  type="email"
                  placeholder="admin@tixspace.id"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-[#8d9591]"
                />
              </span>
            </label>

            <label className="block">
              <span className="text-sm font-semibold">Password</span>
              <span className="mt-2 flex items-center gap-3 rounded-lg border border-black/10 px-3 py-3">
                <LockKeyhole className="h-4 w-4 text-[#69716d]" />
                <input
                  type="password"
                  placeholder="Masukkan password"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-[#8d9591]"
                />
                <button type="button" className="text-[#69716d]" aria-label="Tampilkan password">
                  <Eye className="h-4 w-4" />
                </button>
              </span>
            </label>

            <div className="flex items-center justify-between gap-4 text-sm">
              <label className="flex items-center gap-2 text-[#69716d]">
                <input type="checkbox" className="h-4 w-4 rounded border-black/20 accent-[#171717]" />
                Ingat saya
              </label>
              <Link href="#" className="font-semibold text-[#171717]">Lupa password?</Link>
            </div>

            <Link
              href="/admin"
              className="inline-flex w-full items-center justify-center rounded-lg bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2a2a2a]"
            >
              Masuk Dashboard
            </Link>
          </form>
        </div>

        <p className="text-sm text-[#7d8581]">TixSpace Admin Console 2026</p>
      </section>

      <section className="relative hidden min-h-screen overflow-hidden bg-[#171717] p-8 text-white lg:block">
        <div className="absolute inset-8 rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02))]" />
        <div className="relative flex h-full flex-col justify-between rounded-[2rem] p-8">
          <div className="w-fit rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold text-[#f2b84b]">
            Admin Features
          </div>

          <div>
            <h2 className="max-w-lg text-5xl font-semibold leading-tight tracking-tight">
              Semua keputusan event terlihat dalam satu panel.
            </h2>
            <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
              {[
                'CRUD event/konser',
                'Kategori VIP dan kelas lain',
                'Data penyanyi/artis',
                'Verifikasi pembayaran',
                'Dashboard tiket terjual',
                'Tutup penjualan tiket',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl bg-white/8 p-4">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#f2b84b]" />
                  <span className="text-sm font-medium text-white/85">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

