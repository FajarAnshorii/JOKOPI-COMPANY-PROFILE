'use client'

import { motion } from 'framer-motion'
import { Coffee, Store, UtensilsCrossed, CupSoda } from 'lucide-react'
import { companyData } from '@/data/company'

const iconMap: Record<string, React.ElementType> = {
  Coffee,
  Store,
  UtensilsCrossed,
  CupSoda,
}

export default function SpecialtiesSection() {
  return (
    <section id="specialties" className="bg-coffee-cream py-20 md:py-28">
      <div className="max-w-container mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Title */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <p className="text-coffee-brown font-medium tracking-wider uppercase text-sm mb-4">
              Keahlian Kami
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-black mb-6">
              Spesialisasi Jokopi
            </h2>
            <div className="w-16 h-1 bg-coffee-brown mb-6" />
            <p className="text-base md:text-lg text-coffee-charcoal leading-relaxed mb-8">
              Dengan pengalaman lebih dari satu dekade dalam industri coffee shop,
              Jokopi menawarkan berbagai spesialisasi yang menjadikannya pilihan utama
              bagi pecinta kopi dan komunitas food & beverage.
            </p>
            <div className="flex flex-wrap gap-2">
              {companyData.serviceCategories.map((category, idx) => (
                <span
                  key={`tag-${idx}`}
                  className="px-4 py-2 bg-coffee-warm text-coffee-brown text-sm font-medium rounded-full border border-coffee-brown/20"
                >
                  {category}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Cards */}
          <div className="space-y-6">
            {companyData.specialties.map((item, index) => {
              const Icon = iconMap[item.icon] as any
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-white rounded-2xl p-6 md:p-8 border border-coffee-warm/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start gap-5">
                    <div className="p-4 bg-coffee-cream rounded-xl group-hover:bg-coffee-brown group-hover:text-white transition-colors duration-300">
                      <Icon size={28} className="text-coffee-brown group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-coffee-black mb-2">{item.title}</h3>
                      <p className="text-coffee-charcoal leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
