'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Quote, ArrowRight } from 'lucide-react'
import { companyData } from '@/data/company'

export default function StoryContent() {
  return (
    <section className="bg-coffee-cream py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column - Main Brand Overview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-black mb-8">
              Membangun Budaya Melalui Kopi
            </h2>
            <div className="w-16 h-1 bg-coffee-brown mb-8" />
            <blockquote className="text-xl md:text-2xl text-coffee-accent font-medium italic leading-relaxed mb-8">
              <Quote size={28} className="inline-block mr-2 mb-2 text-coffee-brown/50" />
              &ldquo;{companyData.brandStory.mainCopy}&rdquo;
            </blockquote>
            <p className="text-coffee-warm/60 text-sm tracking-wider uppercase">
              {companyData.hashtag}
            </p>
          </motion.div>

          {/* Right Column - Expanded Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            {companyData.brandStory.expandedNarrative.map((paragraph, index) => (
              <p
                key={index}
                className="text-base md:text-lg text-coffee-charcoal leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>

        {/* Key Points */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid md:grid-cols-2 gap-8"
        >
          <div className="bg-white rounded-2xl p-8 border border-coffee-warm/50">
            <h3 className="text-xl font-bold text-coffee-black mb-4"> Lebih dari Sekadar Kedai Kopi</h3>
            <p className="text-coffee-charcoal leading-relaxed">
              Jokopi bukan sekadar tempat menikmati kopi. Di sini, setiap cangkir menjadi
              awal dari percakapan yang bermakna, koneksi yang dalam, dan hubungan yang
              berharga.
            </p>
          </div>
          <div className="bg-coffee-warm rounded-2xl p-8">
            <h3 className="text-xl font-bold text-coffee-black mb-4">Ruang untuk Bercerita</h3>
            <p className="text-coffee-charcoal leading-relaxed">
              Jokopi dirancang sebagai ruang yang nyaman bagi setiap orang untuk berbagi
              cerita, gagasan, dan pengalaman. Karena di setiap cerita, tersimpan nilai
              yang memperkaya.
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <Link
            href="/culture"
            className="inline-flex items-center gap-2 text-coffee-brown font-medium hover:text-coffee-accent transition-colors"
          >
            Jelajahi Budaya Jokopi
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}