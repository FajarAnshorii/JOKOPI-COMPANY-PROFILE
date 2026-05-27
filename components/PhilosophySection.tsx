'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Heart, Sparkles } from 'lucide-react'
import { companyData } from '@/data/company'

const iconMap: Record<string, React.ElementType> = {
  MessageCircle,
  Heart,
  Sparkles,
}

export default function PhilosophySection() {
  return (
    <section className="bg-coffee-black py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-coffee-brown font-medium tracking-wider uppercase text-sm mb-3">
            Filosofi Kami
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Prinsip yang Menggerakkan Jokopi
          </h2>
          <p className="text-coffee-warm/80 max-w-2xl mx-auto">
            Tiga pilar utama yang menjadi fondasi dalam setiap langkah dan keputusan Jokopi
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {companyData.philosophy.map((item, index) => {
            const Icon = iconMap[item.icon] as any
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group bg-coffee-charcoal rounded-2xl p-8 border border-coffee-warm/10 hover:border-coffee-brown/30 transition-all duration-500"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-coffee-brown/20 rounded-2xl flex items-center justify-center group-hover:bg-coffee-brown/30 transition-colors duration-300">
                    <Icon size={32} className="text-coffee-brown" />
                  </div>
                  <motion.div
                    className="absolute -top-2 -right-2 w-4 h-4 bg-coffee-brown rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-coffee-warm/80 leading-relaxed">{item.description}</p>

                <div className="mt-6 pt-6 border-t border-coffee-warm/10">
                  <span className="text-xs text-coffee-brown font-medium tracking-wider">
                    0{index + 1} / 03
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}