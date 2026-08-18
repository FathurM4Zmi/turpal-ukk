import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  LayoutDashboard,
  MapPin,
  Mic2,
  Music2,
  ShieldCheck,
  Sparkles,
  Ticket,
  TrendingUp,
  Users,
} from 'lucide-react'

const featuredEvents = [
  {
    title: 'Aurora Live in Jakarta',
    artist: 'Aurora',
    date: '18 Sep 2026',
    place: 'Istora Senayan',
    price: 'Rp 450.000',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&h=700&fit=crop',
    badge: 'Hampir habis',
  },
  {
    title: 'Midnight Frequency',
    artist: 'The Solaris',
    date: '02 Okt 2026',
    place: 'Beach City Arena',
    price: 'Rp 375.000',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&h=700&fit=crop',
    badge: 'Presale',
  },
  {
    title: 'Serenade Hall Session',
    artist: 'Nara & Friends',
    date: '21 Nov 2026',
    place: 'The Kasablanka Hall',
    price: 'Rp 290.000',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900&h=700&fit=crop',
    badge: 'Baru',
  },
]

const buyerBenefits = [
  { icon: ShieldCheck, label: 'Tiket resmi dan terverifikasi' },
  { icon: CreditCard, label: 'Pembayaran aman dan mudah dicek' },
  { icon: Clock3, label: 'Status pesanan real-time' },
]

const adminFeatures = [
  'CRUD event dan konser',
  'CRUD kategori tiket seperti VIP, Festival, dan Regular',
  'CRUD penyanyi atau artis',
  'Daftar pesanan dan detail pembeli',
  'Verifikasi pembayaran',
  'Dashboard jumlah tiket terjual',
  'Kuota per kelas tiket',
  'Tutup penjualan tiket kapan saja',
]

const ticketClasses = [
  { name: 'VIP', sold: 186, quota: 220, color: 'bg-amber-400' },
  { name: 'Festival', sold: 740, quota: 900, color: 'bg-cyan-400' },
  { name: 'Regular', sold: 1280, quota: 1600, color: 'bg-violet-400' },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f7f6] text-[#171717]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[#f4f7f6]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#171717] text-white">
              <Music2 className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">TixSpace</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#5f6662] md:flex">
            <a href="#konser" className="transition hover:text-[#171717]">Konser</a>
            <a href="#fitur" className="transition hover:text-[#171717]">Fitur</a>
            <a href="#admin" className="transition hover:text-[#171717]">Admin</a>
            <a href="#kontak" className="transition hover:text-[#171717]">Kontak</a>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/admin/login"
              className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-[#171717] transition hover:bg-black/5 sm:inline-flex"
            >
              Login Admin
            </Link>
            <Link
              href="#konser"
              className="inline-flex items-center gap-2 rounded-lg bg-[#171717] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2a2a2a]"
            >
              Cari Tiket
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden pt-24">
        <div className="mx-auto grid min-h-[calc(100vh-96px)] max-w-7xl items-center gap-10 px-4 pb-10 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
          <div className="max-w-2xl py-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white/60 px-3 py-2 text-sm font-semibold text-[#5f6662]">
              <Sparkles className="h-4 w-4 text-[#0f766e]" />
              Platform tiket konser untuk pembeli dan admin event
            </div>
            <h1 className="text-5xl font-semibold leading-[1.03] tracking-tight text-[#171717] sm:text-6xl lg:text-7xl">
              Tiket konser rapi dari promosi sampai verifikasi.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#5f6662]">
              Landing page untuk menjual tiket, dashboard admin untuk mengelola event, kuota kelas tiket, pesanan, pembayaran, dan status penjualan.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#konser"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2a2a2a]"
              >
                Lihat Konser
                <Ticket className="h-4 w-4" />
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-black/15 bg-white/70 px-6 py-3 text-sm font-semibold text-[#171717] transition hover:bg-white"
              >
                Preview Admin
                <LayoutDashboard className="h-4 w-4" />
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-black/10 py-6">
              <div>
                <dt className="text-sm text-[#69716d]">Tiket terjual</dt>
                <dd className="mt-1 text-2xl font-semibold">12.8K</dd>
              </div>
              <div>
                <dt className="text-sm text-[#69716d]">Event aktif</dt>
                <dd className="mt-1 text-2xl font-semibold">42</dd>
              </div>
              <div>
                <dt className="text-sm text-[#69716d]">Kota</dt>
                <dd className="mt-1 text-2xl font-semibold">18</dd>
              </div>
            </dl>
          </div>

          <div className="relative min-h-[520px] lg:min-h-[640px]">
            <Image
              src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=1100&h=1300&fit=crop"
              alt="Penonton konser dengan lampu panggung"
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="rounded-[2rem] object-cover shadow-2xl shadow-black/20"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/30 bg-[#171717]/82 p-5 text-white shadow-2xl backdrop-blur">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-white/65">Event unggulan</p>
                  <h2 className="mt-1 text-2xl font-semibold">Aurora Live in Jakarta</h2>
                </div>
                <span className="rounded-lg bg-white px-3 py-1 text-sm font-semibold text-[#171717]">Presale</span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-white/80">
                <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" />18 Sep 2026</span>
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />Istora Senayan</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fitur" className="bg-[#171717] py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {buyerBenefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <div key={benefit.label} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#f2b84b]">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="text-lg font-medium">{benefit.label}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section id="konser" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0f766e]">Konser Pilihan</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[#171717]">Event yang siap dijual</h2>
            </div>
            <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717]">
              Kelola dari admin
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredEvents.map((event) => (
              <article key={event.title} className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-lg bg-white px-3 py-1 text-xs font-semibold text-[#171717] shadow-sm">
                    {event.badge}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#0f766e]">
                    <Mic2 className="h-4 w-4" />
                    {event.artist}
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-[#171717]">{event.title}</h3>
                  <div className="mt-4 space-y-2 text-sm text-[#69716d]">
                    <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4" />{event.date}</p>
                    <p className="flex items-center gap-2"><MapPin className="h-4 w-4" />{event.place}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-lg font-semibold">{event.price}</span>
                    <button className="rounded-lg bg-[#171717] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2a2a2a]">
                      Beli
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="admin" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0f766e]">Admin Console</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[#171717]">Satu dashboard untuk operasional konser.</h2>
            <p className="mt-5 text-lg leading-8 text-[#5f6662]">
              Admin bisa mengelola data inti, mengawasi penjualan, memeriksa pembayaran, dan menutup penjualan ketika kuota habis atau event sudah siap dikunci.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {adminFeatures.map((feature) => (
                <div key={feature} className="flex items-start gap-3 rounded-xl border border-black/10 bg-[#f4f7f6] p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1d7f65]" />
                  <span className="text-sm font-medium text-[#39342d]">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/10 bg-[#f4f7f6] p-4 shadow-xl shadow-black/10">
            <div className="rounded-xl border border-black/10 bg-white p-5">
              <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm text-[#69716d]">Dashboard hari ini</p>
                  <h3 className="text-2xl font-semibold">Penjualan tiket</h3>
                </div>
                <span className="inline-flex items-center gap-2 rounded-lg bg-[#e6f4ef] px-3 py-2 text-sm font-semibold text-[#1d7f65]">
                  <TrendingUp className="h-4 w-4" />
                  +18.4%
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-[#171717] p-4 text-white">
                  <p className="text-sm text-white/60">Terjual</p>
                  <p className="mt-2 text-3xl font-semibold">2,206</p>
                </div>
                <div className="rounded-xl bg-[#f2b84b] p-4 text-[#171717]">
                  <p className="text-sm text-black/60">Pending</p>
                  <p className="mt-2 text-3xl font-semibold">84</p>
                </div>
                <div className="rounded-xl bg-[#dff3f7] p-4 text-[#10353d]">
                  <p className="text-sm text-black/60">Sisa kuota</p>
                  <p className="mt-2 text-3xl font-semibold">694</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {ticketClasses.map((ticket) => {
                  const percent = Math.round((ticket.sold / ticket.quota) * 100)
                  return (
                    <div key={ticket.name}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-semibold">{ticket.name}</span>
                        <span className="text-[#69716d]">{ticket.sold}/{ticket.quota}</span>
                      </div>
                      <div className="h-2 rounded-full bg-black/10">
                        <div className={`h-2 rounded-full ${ticket.color}`} style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 rounded-xl border border-black/10">
                <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-black/10 px-4 py-3 text-sm font-semibold text-[#69716d]">
                  <span>Pesanan terbaru</span>
                  <span>Status</span>
                </div>
                {[
                  ['Dimas Pratama', 'VIP x2', 'Perlu verifikasi'],
                  ['Rani Kirana', 'Festival x4', 'Lunas'],
                  ['Naufal Ardi', 'Regular x1', 'Menunggu bayar'],
                ].map(([name, order, status]) => (
                  <div key={name} className="grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-3 text-sm">
                    <div>
                      <p className="font-semibold">{name}</p>
                      <p className="text-[#69716d]">{order}</p>
                    </div>
                    <span className="rounded-lg bg-black/5 px-3 py-1 font-medium">{status}</span>
                  </div>
                ))}
              </div>
            </div>
            <Link
              href="/admin"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2a2a2a]"
            >
              Buka Dashboard Admin
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer id="kontak" className="border-t border-black/10 bg-[#171717] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#171717]">
                <Music2 className="h-5 w-5" />
              </span>
              <span className="text-lg font-semibold">TixSpace</span>
            </div>
            <p className="mt-3 max-w-md text-sm text-white/60">
              Platform tiket konser dengan tampilan publik dan admin console untuk kebutuhan operasional.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-white/70">
            <span className="inline-flex items-center gap-2"><BadgeCheck className="h-4 w-4" />Tiket resmi</span>
            <span className="inline-flex items-center gap-2"><Users className="h-4 w-4" />Admin event</span>
          </div>
        </div>
      </footer>
    </main>
  )
}

