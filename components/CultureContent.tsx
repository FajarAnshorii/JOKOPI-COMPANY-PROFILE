'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Coffee, Users, MessageSquare, Award, ArrowRight } from 'lucide-react'

const culturePoints = [
  {
    icon: Coffee,
    title: 'Titik Temu',
    description:
      'Jokopi hadir sebagai ruang yang mempertemukan berbagai kalangan untuk berbagi cerita dan pengalaman melalui secangkir kopi.',
  },
  {
    icon: MessageSquare,
    title: 'Ruang Bercerita',
    description:
      'Setiap gerai Jokopi dirancang untuk menjadi tempat yang nyaman bagi percakapan bermakna dan koneksi antarindividu.',
  },
  {
    icon: Users,
    title: 'Ramah Komunitas',
    description:
      'Jokopi membangun hubungan erat dengan komunitas lokal melalui berbagai kegiatan dan program yang menggerakkan kebersamaan.',
  },
  {
    icon: Award,
    title: 'Modern Indonesia F&B',
    description:
      'Sebagai perusahaan food & beverage modern Indonesia, Jokopi membawa identitas lokal yang autentik dengan standar internasional.',
  },
]

export default function CultureContent() {
  return (
    <section className="bg-coffee-cream py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-coffee-brown font-medium tracking-wider uppercase text-sm mb-4">
              Budaya Kami
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-black mb-6">
              Membangun Kebersamaan
            </h2>
            <div className="w-16 h-1 bg-coffee-brown mb-8" />
            <p className="text-base md:text-lg text-coffee-charcoal leading-relaxed mb-8">
              Di Jokopi, kami percaya bahwa kopi bukan hanya minuman—ia adalah medium
              yang menyatukan orang-orang, cerita, dan budaya. Budaya positif dibangun
              dari interaksi sehari-hari yang bermakna.
            </p>

            <div className="space-y-6">
              {culturePoints.map((point, index) => {
                const Icon = point.icon
                return (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="p-3 bg-coffee-warm rounded-xl h-fit">
                      <Icon size={20} className="text-coffee-brown" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-coffee-black mb-1">{point.title}</h4>
                      <p className="text-sm text-coffee-charcoal leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-gradient-to-br from-coffee-warm via-coffee-cream to-coffee-brown/20 rounded-3xl overflow-hidden relative">
              {/* Abstract coffee-inspired visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  {/* Large circle */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-2 border-coffee-brown/20" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-coffee-brown/30" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-coffee-brown/10" />

                  {/* Center element */}
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-coffee-brown rounded-full flex items-center justify-center shadow-lg"
                  >
                    <Coffee size={32} className="text-white" />
                  </motion.div>

                  {/* Decorative dots */}
                  <motion.div
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-12 right-12 w-4 h-4 bg-coffee-brown rounded-full opacity-60"
                  />
                  <motion.div
                    animate={{ y: [5, -5, 5] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-16 left-16 w-3 h-3 bg-coffee-accent rounded-full opacity-40"
                  />
                  <motion.div
                    animate={{ y: [-3, 3, -3] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-24 left-24 w-2 h-2 bg-coffee-brown rounded-full opacity-50"
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl"
            >
              <p className="text-3xl font-bold text-coffee-brown">2018</p>
              <p className="text-xs text-coffee-charcoal uppercase tracking-wider">
                Berdiri Sejak
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-coffee-brown font-medium hover:text-coffee-accent transition-colors"
          >
            Hubungi Kami
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}