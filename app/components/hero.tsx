'use client'

import { motion } from 'framer-motion'
import { Headphones, Users, Calendar, Star, Ticket, Play } from 'lucide-react'

export default function Hero() {
  const stats = [
    { icon: Headphones, label: 'Konser Live', value: '200+', color: 'purple' },
    { icon: Users, label: 'Penonton', value: '50K+', color: 'blue' },
    { icon: Calendar, label: 'Event Bulan Ini', value: '15', color: 'green' },
    { icon: Star, label: 'Rating', value: '4.8/5.0', color: 'yellow' },
  ]

  return (
    <section id="home" className="min-h-screen pt-20 flex items-center bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-purple-600/20 text-purple-400 px-4 py-2 rounded-full border border-purple-500/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-400" />
              </span>
              Konser Terbaik 2026
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Dapatkan Tiket
              <span className="gradient-text block">Konser Favoritmu</span>
            </h1>

            <p className="text-gray-400 text-lg max-w-lg">
              Temukan dan beli tiket konser dari artis favoritmu dengan mudah dan cepat.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-colors flex items-center gap-2"
              >
                <Ticket className="w-5 h-5" />
                Cari Tiket
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-gray-700 hover:border-purple-500 text-white px-8 py-3 rounded-full font-semibold transition-colors flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                Lihat Video
              </motion.button>
            </div>
          </motion.div>

          {/* Right Content - Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 blur-3xl rounded-full" />
            <div className="relative grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                const colors = {
                  purple: 'bg-purple-600/20 border-purple-500/30',
                  blue: 'bg-blue-600/20 border-blue-500/30',
                  green: 'bg-green-600/20 border-green-500/30',
                  yellow: 'bg-yellow-600/20 border-yellow-500/30',
                }
                const iconColors = {
                  purple: 'text-purple-400',
                  blue: 'text-blue-400',
                  green: 'text-green-400',
                  yellow: 'text-yellow-400',
                }
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className={`glass p-4 rounded-xl border ${colors[stat.color as keyof typeof colors]} hover:scale-105 transition-transform cursor-default`}
                  >
                    <Icon className={`w-6 h-6 ${iconColors[stat.color as keyof typeof iconColors]} mb-2`} />
                    <p className="text-white font-semibold text-lg">{stat.value}</p>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}