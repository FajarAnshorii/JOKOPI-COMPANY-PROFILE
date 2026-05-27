'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Clock, ArrowRight } from 'lucide-react'
import { companyData } from '@/data/company'

export default function LocationsPreview() {
  const previewLocations = companyData.locations.slice(0, 6)

  return (
    <section className="bg-coffee-cream py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-coffee-brown font-medium tracking-wider uppercase text-sm mb-3">
            Kehadiran Kami
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-coffee-black mb-4">
            Kehadiran Jokopi
          </h2>
          <p className="text-coffee-charcoal max-w-3xl mx-auto leading-relaxed">
            Beberapa area dan gerai yang menjadi bagian dari kehadiran Jokopi.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {previewLocations.map((location, index) => (
            <motion.div
              key={location.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-xl p-5 border border-coffee-warm/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-coffee-cream rounded-lg">
                  <MapPin size={18} className="text-coffee-brown" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-coffee-black truncate">{location.name}</h3>
                  <p className="text-xs text-coffee-brown mt-1">{location.note}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 text-coffee-brown font-medium hover:text-coffee-accent transition-colors"
          >
            Lihat Semua Lokasi
            <ArrowRight size={18} />
          </Link>
        </motion.div>

        {/* Operating Hours Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 bg-coffee-black rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6"
        >
          <div className="p-4 bg-coffee-brown/20 rounded-xl">
            <Clock size={28} className="text-coffee-brown" />
          </div>
          <div>
            <h4 className="text-white font-semibold mb-1">Informasi Operasional</h4>
            <p className="text-coffee-warm/80 text-sm">
              Beberapa gerai Jokopi beroperasi 24 jam.{' '}
              <span className="text-coffee-brown font-medium">
                JOKOPI ALVA: 07.30 – 21.30
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}