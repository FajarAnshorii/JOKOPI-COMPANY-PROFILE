'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Quote } from 'lucide-react'
import { companyData } from '@/data/company'

export default function StoryPreview() {
  return (
    <section className="bg-coffee-cream py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16">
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
              {companyData.brandStory.title}
            </h2>
            <div className="w-16 h-1 bg-coffee-brown mb-8" />
            <blockquote className="text-xl md:text-2xl text-coffee-accent font-medium italic leading-relaxed">
              <Quote size={24} className="inline-block mr-2 mb-1 text-coffee-brown/50" />
              &ldquo;{companyData.brandStory.mainCopy}&rdquo;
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
            <p className="text-base md:text-lg text-coffee-charcoal leading-relaxed">
              {companyData.brandStory.expandedNarrative[0]}
            </p>
            <p className="text-base md:text-lg text-coffee-charcoal leading-relaxed">
              {companyData.brandStory.expandedNarrative[1]}
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="pt-4"
            >
              <Link
                href="/story"
                className="inline-flex items-center gap-2 text-coffee-brown font-medium hover:text-coffee-accent transition-colors"
              >
                Tentang Jokopi
                <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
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