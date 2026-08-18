'use client'

import { motion } from 'framer-motion'
import { Music, Users, Star, Building2, Shield, CreditCard, Headphones } from 'lucide-react'

const stats = [
  { icon: Music, value: '200+', label: 'Konser' },
  { icon: Users, value: '50K+', label: 'Pengguna' },
  { icon: Star, value: '4.8', label: 'Rating' },
  { icon: Building2, value: '15', label: 'Kota' },
]

const features = [
  { icon: Shield, label: '100% Tiket Original' },
  { icon: CreditCard, label: 'Pembayaran Aman' },
  { icon: Headphones, label: 'Dukungan 24/7' },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">
              Tentang Kami
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Platform Tiket Konser <span className="gradient-text">Terpercaya</span>
            </h2>
            <p className="text-gray-400 mb-6">
              ConcertHub adalah platform terdepan untuk membeli tiket konser di Indonesia.
              Kami menyediakan akses mudah ke ribuan konser dari artis lokal dan internasional.
            </p>
            <div className="space-y-3">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <Icon className="w-5 h-5 text-purple-500 flex-shrink-0" />
                    <span>{feature.label}</span>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="glass p-6 rounded-xl text-center border border-gray-700 hover:border-purple-500 transition-colors"
                >
                  <Icon className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                  <p className="text-3xl font-bold text-purple-500">{stat.value}</p>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
