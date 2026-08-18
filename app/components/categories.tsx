'use client'

import { motion } from 'framer-motion'
import { Guitar, Headphones, Drum, Mic2 } from 'lucide-react'

const categories = [
  { id: 1, name: 'Rock', icon: Guitar, count: 45, color: 'from-red-500 to-red-600' },
  { id: 2, name: 'Pop', icon: Headphones, count: 38, color: 'from-purple-500 to-pink-500' },
  { id: 3, name: 'EDM', icon: Drum, count: 29, color: 'from-blue-500 to-cyan-500' },
  { id: 4, name: 'Jazz', icon: Mic2, count: 22, color: 'from-yellow-500 to-orange-500' },
]

export default function Categories() {
  return (
    <section id="categories" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Jelajahi <span className="gradient-text">Kategori</span>
          </h2>
          <p className="text-gray-400">Temukan konser sesuai genre musik favoritmu</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass p-6 rounded-xl text-center border border-gray-700 hover:border-purple-500 transition-all cursor-pointer group"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-gradient-to-br ${category.color} bg-opacity-20 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-white font-semibold">{category.name}</h3>
                <p className="text-gray-400 text-sm">{category.count} Konser</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}