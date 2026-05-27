'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Briefcase, MapPin } from 'lucide-react'
import { companyData } from '@/data/company'

// Lazy-load the 3D canvas — keeps initial page load fast
const HeroCanvas = dynamic(() => import('./HeroCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-center">
        <p className="text-coffee-brown text-4xl mb-2">☕</p>
        <p className="text-coffee-charcoal/50 text-xs font-medium tracking-wider">
          Loading...
        </p>
      </div>
    </div>
  ),
})

export default function HeroSection() {
  return (
    <section className="min-h-screen relative overflow-hidden bg-coffee-cream">
      {/* ─── 1. Full-Width 3D Cafe Atmosphere Background ─── */}
      <div className="absolute inset-0 z-0">
        <HeroCanvas />
      </div>

      {/* ─── 2. Text Readability Overlay (Left Side Gradient) ─── */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-coffee-cream via-coffee-cream/80 to-transparent pointer-events-none" />

      {/* Background ambient blurs (Subtle) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 opacity-60">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.08, scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-coffee-brown rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.06, scale: 1 }}
          transition={{ duration: 2, delay: 0.4, ease: 'easeOut' }}
          className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-coffee-accent rounded-full blur-3xl"
        />
      </div>

      {/* ─── 3. Content Layer ─── */}
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16 pt-24 md:pt-28 pb-12 relative z-20 pointer-events-none min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 w-full">
          {/* Left Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="order-2 lg:order-1 pointer-events-auto"
          >
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-coffee-brown font-medium tracking-[0.2em] uppercase text-xs mb-5"
            >
              {companyData.industry}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold text-coffee-black leading-[1.1] mb-7 drop-shadow-sm"
            >
              {companyData.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-coffee-accent font-medium mb-5 italic leading-relaxed drop-shadow-sm"
            >
              &ldquo;{companyData.overview}&rdquo;
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-base text-coffee-charcoal leading-relaxed mb-9 max-w-lg font-medium"
            >
              Sejak 2018, Jokopi tumbuh sebagai brand food &amp; beverage yang
              menjadikan kopi sebagai medium universal untuk membangun percakapan,
              kedekatan, dan budaya positif.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <Link
                href="/overview"
                className="btn-primary flex items-center justify-center gap-2 shadow-lg"
              >
                Lihat Overview
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/story"
                className="btn-secondary flex items-center justify-center gap-2 bg-white/50 backdrop-blur-sm border-white"
              >
                Tentang Jokopi
              </Link>
            </motion.div>

            {/* Quick Facts */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="grid grid-cols-3 gap-5 pt-8 border-t border-coffee-brown/20"
            >
              <div className="flex items-center gap-2.5">
                <Calendar size={15} className="text-coffee-brown shrink-0" />
                <div>
                  <p className="text-[10px] text-coffee-brown uppercase tracking-[0.15em] font-bold">
                    Founded
                  </p>
                  <p className="text-sm font-bold text-coffee-black drop-shadow-sm">
                    {companyData.founded}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Briefcase size={15} className="text-coffee-brown shrink-0" />
                <div>
                  <p className="text-[10px] text-coffee-brown uppercase tracking-[0.15em] font-bold">
                    Industry
                  </p>
                  <p className="text-sm font-bold text-coffee-black drop-shadow-sm">
                    F&amp;B Services
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin size={15} className="text-coffee-brown shrink-0" />
                <div>
                  <p className="text-[10px] text-coffee-brown uppercase tracking-[0.15em] font-bold">
                    HQ
                  </p>
                  <p className="text-sm font-bold text-coffee-black drop-shadow-sm">
                    Jawa Timur
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Empty (Allows pointer events to pass through to the 3D Canvas beneath) */}
          <div className="order-1 lg:order-2 h-[400px] lg:h-auto w-full pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
