'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Calendar, Star, Ticket } from 'lucide-react'
import { Concert } from '../types'

const concerts: Concert[] = [
  {
    id: 1,
    title: 'Rock Festival 2026',
    category: 'Rock',
    date: '15 Mar 2026',
    location: 'Jakarta, Indonesia',
    price: 350000,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=400&fit=crop',
  },
  {
    id: 2,
    title: 'EDM Night',
    category: 'EDM',
    date: '22 Mar 2026',
    location: 'Bandung, Indonesia',
    price: 280000,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=400&fit=crop',
  },
  {
    id: 3,
    title: 'Jazz & Blues',
    category: 'Jazz',
    date: '5 Apr 2026',
    location: 'Yogyakarta, Indonesia',
    price: 420000,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&h=400&fit=crop',
  },
  {
    id: 4,
    title: 'Pop Symphony',
    category: 'Pop',
    date: '12 Apr 2026',
    location: 'Surabaya, Indonesia',
    price: 390000,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop',
  },
  {
    id: 5,
    title: 'Metal Mayhem',
    category: 'Rock',
    date: '20 Apr 2026',
    location: 'Medan, Indonesia',
    price: 450000,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop',
  },
  {
    id: 6,
    title: 'Acoustic Night',
    category: 'Pop',
    date: '28 Apr 2026',
    location: 'Bali, Indonesia',
    price: 320000,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=400&fit=crop',
  },
]

export default function Concerts() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredConcerts = selectedCategory
    ? concerts.filter(c => c.category === selectedCategory)
    : concerts

  const handleBuyTicket = (title: string) => {
    alert(`🎫 Anda akan membeli tiket untuk: ${title}\nSilahkan lanjut ke halaman pembayaran.`)
  }

  return (
    <section id="concerts" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              Konser <span className="gradient-text">Populer</span>
            </h2>
            <p className="text-gray-400">Konser yang paling banyak dicari minggu ini</p>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-purple-400 hover:text-purple-300 transition-colors font-semibold flex items-center gap-2"
          >
            Lihat Semua
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </motion.button>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              selectedCategory === null
                ? 'bg-purple-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Semua
          </button>
          {['Rock', 'EDM', 'Jazz', 'Pop'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredConcerts.map((concert, index) => (
            <motion.div
              key={concert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="glass rounded-xl overflow-hidden border border-gray-700 hover:border-purple-500 transition-all group"
            >
              <div className="relative h-48">
                <Image
                  src={concert.image}
                  alt={concert.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-purple-600 px-3 py-1 rounded-full text-white text-xs font-semibold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  {concert.rating}
                </div>
                <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {concert.date}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-white text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
                  {concert.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {concert.location}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-purple-400 font-bold text-lg">
                    Rp {concert.price.toLocaleString('id-ID')}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleBuyTicket(concert.title)}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors flex items-center gap-2"
                  >
                    <Ticket className="w-4 h-4" />
                    Beli Tiket
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
