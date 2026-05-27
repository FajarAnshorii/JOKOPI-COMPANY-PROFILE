'use client'

import { motion } from 'framer-motion'

interface PageHeaderProps {
  title: string
  subtitle?: string
  description?: string
}

export default function PageHeader({ title, subtitle, description }: PageHeaderProps) {
  return (
    <section className="bg-coffee-black pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {subtitle && (
            <p className="text-coffee-brown font-medium tracking-wider uppercase text-sm mb-4">
              {subtitle}
            </p>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {title}
          </h1>
          {description && (
            <p className="text-coffee-warm/80 text-lg leading-relaxed">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
