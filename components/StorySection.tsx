'use client'

import { motion } from 'framer-motion'
import { companyData } from '@/data/company'

export default function StorySection() {
  const { brandStory } = companyData

  return (
    <section id="story" className="bg-coffee-cream py-20 md:py-28">
      <div className="max-w-container mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Title & Main Copy */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-coffee-brown font-medium tracking-wider uppercase text-sm mb-4">
              Cerita Kami
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-black mb-6">
              {brandStory.title}
            </h2>
            <div className="w-16 h-1 bg-coffee-brown mb-8" />
            <blockquote className="text-xl md:text-2xl text-coffee-accent font-medium italic leading-relaxed">
              &ldquo;{brandStory.mainCopy}&rdquo;
            </blockquote>
          </motion.div>

          {/* Right Column - Expanded Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            {brandStory.expandedNarrative.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="text-base md:text-lg text-coffee-charcoal leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="pt-6 border-t border-coffee-warm"
            >
              <p className="text-sm text-coffee-brown font-medium tracking-wider uppercase">
                {companyData.hashtag}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
