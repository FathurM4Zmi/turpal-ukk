'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  LayoutDashboard,
  LockKeyhole,
  Mic2,
  PauseCircle,
  PenLine,
  Plus,
  Search,
  ShieldCheck,
  Ticket,
  Users,
  XCircle,
} from 'lucide-react'

const stats = [
  { label: 'Tiket terjual', value: '2,206', note: '+18.4% dari minggu lalu', icon: Ticket, tone: 'bg-[#171717] text-white' },
  { label: 'Revenue', value: 'Rp 982 jt', note: '84 pembayaran pending', icon: CircleDollarSign, tone: 'bg-[#f2b84b] text-[#171717]' },
  { label: 'Event aktif', value: '12', note: '3 event presale', icon: CalendarDays, tone: 'bg-[#dff3f7] text-[#10353d]' },
  { label: 'Pembeli', value: '8,412', note: '1,280 pembeli baru', icon: Users, tone: 'bg-[#e6f4ef] text-[#1d7f65]' },
]

const events = [
  { name: 'Aurora Live in Jakarta', date: '18 Sep 2026', status: 'Dibuka', sold: 2206, quota: 2720 },
  { name: 'Midnight Frequency', date: '02 Okt 2026', status: 'Presale', sold: 814, quota: 1600 },
  { name: 'Serenade Hall Session', date: '21 Nov 2026', status: 'Draft', sold: 0, quota: 900 },
]

const ticketClasses = [
  { className: 'VIP', price: 'Rp 1.250.000', sold: 186, quota: 220, status: 'Hampir habis' },
  { className: 'Festival', price: 'Rp 650.000', sold: 740, quota: 900, status: 'Dibuka' },
  { className: 'Regular', price: 'Rp 350.000', sold: 1280, quota: 1600, status: 'Dibuka' },
]

const orders = [
  { buyer: 'Dimas Pratama', ticket: 'VIP x2', amount: 'Rp 2.500.000', status: 'Perlu verifikasi', tone: 'bg-[#fff4d6] text-[#7a5818]' },
  { buyer: 'Rani Kirana', ticket: 'Festival x4', amount: 'Rp 2.600.000', status: 'Lunas', tone: 'bg-[#e6f4ef] text-[#1d7f65]' },
  { buyer: 'Naufal Ardi', ticket: 'Regular x1', amount: 'Rp 350.000', status: 'Menunggu bayar', tone: 'bg-black/5 text-[#5f6662]' },
  { buyer: 'Sekar Putri', ticket: 'VIP x1', amount: 'Rp 1.250.000', status: 'Perlu verifikasi', tone: 'bg-[#fff4d6] text-[#7a5818]' },
]

const artists = ['Aurora', 'The Solaris', 'Nara & Friends', 'Maya River', 'Dawnline']

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Event', icon: CalendarDays },
  { label: 'Kategori Tiket', icon: Ticket },
  { label: 'Artis', icon: Mic2 },
  { label: 'Pesanan', icon: Users },
  { label: 'Pembayaran', icon: ShieldCheck },
]

export default function AdminPage() {
  const [saleOpen, setSaleOpen] = useState(true)
  const [activeMenu, setActiveMenu] = useState('Dashboard')

  return (
    <main className="min-h-screen bg-[#f4f7f6] text-[#171717]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-black/10 bg-[#171717] p-5 text-white lg:block">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[#171717]">
            <Ticket className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold">TixSpace</p>
            <p className="text-xs text-white/50">Admin Console</p>
          </div>
        </Link>

        <nav className="mt-8 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeMenu === item.label
            return (
              <button
                key={item.label}
                onClick={() => setActiveMenu(item.label)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                  isActive ? 'bg-white text-[#171717]' : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="absolute inset-x-5 bottom-5 rounded-xl border border-white/10 bg-white/8 p-4">
          <p className="text-sm font-semibold">Status penjualan</p>
          <p className="mt-1 text-xs leading-5 text-white/55">Gunakan kontrol ini saat kuota habis atau pembayaran perlu dikunci.</p>
          <button
            onClick={() => setSaleOpen((value) => !value)}
            className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
              saleOpen ? 'bg-[#f2b84b] text-[#171717]' : 'bg-white/10 text-white'
            }`}
          >
            {saleOpen ? <PauseCircle className="h-4 w-4" /> : <LockKeyhole className="h-4 w-4" />}
            {saleOpen ? 'Tutup penjualan' : 'Buka penjualan'}
          </button>
        </div>
      </aside>

      <section className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f4f7f6]/90 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-sm text-[#69716d]">Admin</p>
              <h1 className="text-2xl font-semibold tracking-tight">Dashboard Operasional</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-2 md:flex">
                <Search className="h-4 w-4 text-[#69716d]" />
                <input className="w-52 bg-transparent text-sm outline-none placeholder:text-[#7d8581]" placeholder="Cari event, pesanan..." />
              </div>
              <Link href="/admin/login" className="rounded-lg border border-black/10 bg-white px-4 py-2 text-sm font-semibold transition hover:bg-black/5">
                Login
              </Link>
            </div>
          </div>
        </header>

        <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="rounded-xl border border-black/10 bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#69716d]">{stat.label}</p>
                      <p className="mt-3 text-3xl font-semibold tracking-tight">{stat.value}</p>
                    </div>
                    <span className={`flex h-11 w-11 items-center justify-center rounded-lg ${stat.tone}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-[#69716d]">{stat.note}</p>
                </div>
              )
            })}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
            <div className="rounded-xl border border-black/10 bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-4 border-b border-black/10 p-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-semibold">CRUD Event/Konser</h2>
                  <p className="text-sm text-[#69716d]">Kelola nama event, jadwal, lokasi, kuota, dan status penjualan.</p>
                </div>
                <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2a2a2a]">
                  <Plus className="h-4 w-4" />
                  Event
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-black/[0.03] text-[#69716d]">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Event</th>
                      <th className="px-5 py-3 font-semibold">Tanggal</th>
                      <th className="px-5 py-3 font-semibold">Status</th>
                      <th className="px-5 py-3 font-semibold">Kuota</th>
                      <th className="px-5 py-3 font-semibold">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {events.map((event) => {
                      const percent = Math.round((event.sold / event.quota) * 100)
                      return (
                        <tr key={event.name}>
                          <td className="px-5 py-4 font-semibold">{event.name}</td>
                          <td className="px-5 py-4 text-[#69716d]">{event.date}</td>
                          <td className="px-5 py-4">
                            <span className="rounded-lg bg-black/5 px-3 py-1 font-medium">{event.status}</span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-2 w-28 rounded-full bg-black/10">
                                <div className="h-2 rounded-full bg-[#171717]" style={{ width: `${percent}%` }} />
                              </div>
                              <span className="text-[#69716d]">{event.sold}/{event.quota}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <button className="inline-flex items-center gap-2 rounded-lg border border-black/10 px-3 py-2 font-semibold transition hover:bg-black/5">
                              <PenLine className="h-4 w-4" />
                              Edit
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Kuota tiket</h2>
                  <p className="text-sm text-[#69716d]">Per kelas/kategori.</p>
                </div>
                <button className="rounded-lg border border-black/10 px-3 py-2 text-sm font-semibold transition hover:bg-black/5">
                  Kategori
                </button>
              </div>

              <div className="mt-5 space-y-4">
                {ticketClasses.map((ticketClass) => {
                  const percent = Math.round((ticketClass.sold / ticketClass.quota) * 100)
                  return (
                    <div key={ticketClass.className} className="rounded-xl border border-black/10 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{ticketClass.className}</p>
                          <p className="text-sm text-[#69716d]">{ticketClass.price}</p>
                        </div>
                        <span className="rounded-lg bg-black/5 px-3 py-1 text-xs font-semibold">{ticketClass.status}</span>
                      </div>
                      <div className="mt-4">
                        <div className="mb-2 flex justify-between text-sm text-[#69716d]">
                          <span>{percent}% terjual</span>
                          <span>{ticketClass.sold}/{ticketClass.quota}</span>
                        </div>
                        <div className="h-2 rounded-full bg-black/10">
                          <div className="h-2 rounded-full bg-[#f2b84b]" style={{ width: `${percent}%` }} />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">CRUD Penyanyi/Artis</h2>
                  <p className="text-sm text-[#69716d]">Data artis untuk relasi event.</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-lg bg-[#171717] px-3 py-2 text-sm font-semibold text-white">
                  <Plus className="h-4 w-4" />
                  Artis
                </button>
              </div>
              <div className="mt-5 space-y-3">
                {artists.map((artist) => (
                  <div key={artist} className="flex items-center justify-between rounded-xl border border-black/10 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#dff3f7] text-[#10353d]">
                        <Mic2 className="h-4 w-4" />
                      </span>
                      <span className="font-semibold">{artist}</span>
                    </div>
                    <button className="rounded-lg border border-black/10 p-2 transition hover:bg-black/5" aria-label={`Edit ${artist}`}>
                      <PenLine className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-black/10 bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-4 border-b border-black/10 p-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-semibold">Daftar pesanan dan verifikasi pembayaran</h2>
                  <p className="text-sm text-[#69716d]">Cek bukti pembayaran, setujui, atau tolak pesanan.</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-lg border border-black/10 px-3 py-2 text-sm font-semibold transition hover:bg-black/5">
                  Filter
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
              <div className="divide-y divide-black/10">
                {orders.map((order) => (
                  <div key={`${order.buyer}-${order.ticket}`} className="grid gap-4 p-5 md:grid-cols-[1fr_auto] md:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="font-semibold">{order.buyer}</p>
                        <span className={`rounded-lg px-3 py-1 text-xs font-semibold ${order.tone}`}>{order.status}</span>
                      </div>
                      <p className="mt-1 text-sm text-[#69716d]">{order.ticket} - {order.amount}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="inline-flex items-center gap-2 rounded-lg bg-[#e6f4ef] px-3 py-2 text-sm font-semibold text-[#1d7f65] transition hover:bg-[#d7eee6]">
                        <CheckCircle2 className="h-4 w-4" />
                        Verifikasi
                      </button>
                      <button className="inline-flex items-center gap-2 rounded-lg bg-[#f7e3df] px-3 py-2 text-sm font-semibold text-[#9a3c2e] transition hover:bg-[#f0d2cc]">
                        <XCircle className="h-4 w-4" />
                        Tolak
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-black/10 bg-[#171717] p-5 text-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#f2b84b]">
                  <Clock3 className="h-4 w-4" />
                  Kontrol penjualan
                </div>
                <h2 className="mt-2 text-2xl font-semibold">Penjualan saat ini {saleOpen ? 'dibuka' : 'ditutup'}.</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/60">
                  Saat ditutup, pembeli tidak bisa checkout tiket baru. Pesanan lama tetap bisa dilihat dan diverifikasi admin.
                </p>
              </div>
              <button
                onClick={() => setSaleOpen((value) => !value)}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${
                  saleOpen ? 'bg-[#f2b84b] text-[#171717] hover:bg-[#e7b84f]' : 'bg-white text-[#171717] hover:bg-white/90'
                }`}
              >
                {saleOpen ? <PauseCircle className="h-4 w-4" /> : <LockKeyhole className="h-4 w-4" />}
                {saleOpen ? 'Tutup Penjualan Tiket' : 'Buka Penjualan Tiket'}
              </button>
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}

