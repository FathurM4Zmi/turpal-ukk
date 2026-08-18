import { Music } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900/50 border-t border-gray-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Music className="w-6 h-6 text-purple-500" />
              <span className="text-white text-xl font-bold">
                Concert<span className="text-purple-500">Hub</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm">
              Platform tiket konser terbaik untuk pengalaman musik yang tak terlupakan.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Perusahaan</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Tentang</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Karir</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Dukungan</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Pusat Bantuan</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Kebijakan Privasi</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Ikuti Kami</h4>
            <div className="flex gap-3">
              <Link
                href="#"
                className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gradient-to-tr from-purple-600 to-pink-600 transition-all"
              >
                <FontAwesomeIcon icon={faInstagram} className="w-5 h-5 text-white" />
              </Link>
              <Link
                href="#"
                className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-black transition-all"
              >
                <FontAwesomeIcon icon={faTwitter} className="w-5 h-5 text-white" />
              </Link>
              <Link
                href="#"
                className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-600 transition-all"
              >
                <FontAwesomeIcon icon={faYoutube} className="w-5 h-5 text-white" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2026 ConcertHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}