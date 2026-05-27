'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { companyData } from '@/data/company'

export default function GallerySection() {
  return (
    <section id="gallery" className="bg-coffee-warm py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-coffee-brown font-medium tracking-wider uppercase text-sm mb-3">
            Galeri
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-coffee-black mb-4">
            Momen Jokopi
          </h2>
          <p className="text-coffee-charcoal max-w-2xl mx-auto">
            Eksplorasi visual pengalaman Jokopi dalam setiap aspek—from coffee culture
            hingga community space.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {companyData.gallery.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0 || index === 3 ? 'row-span-2 aspect-[3/4]' : 'aspect-square'
              }`}
            >
              <GalleryItem title={item.title} image={item.image} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function GalleryItem({
  title,
  image,
  index,
}: {
  title: string
  image: string
  index: number
}) {
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const gradients = [
    'from-coffee-brown/80 to-coffee-charcoal/80',
    'from-coffee-accent/80 to-coffee-brown/80',
    'from-coffee-charcoal/80 to-coffee-black/80',
    'from-coffee-brown/80 to-coffee-accent/80',
    'from-coffee-accent/80 to-coffee-charcoal/80',
    'from-coffee-charcoal/80 to-coffee-brown/80',
  ]

  return (
    <>
      {!hasError && (
        <Image
          src={image}
          alt={title}
          fill
          className={`object-cover transition-transform duration-500 group-hover:scale-110 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setHasError(true)
            setIsLoading(false)
          }}
        />
      )}

      {/* Elegant fallback placeholder / loading state */}
      {(isLoading || hasError) && (
        <div className="absolute inset-0 bg-gradient-to-br from-coffee-warm via-coffee-cream to-coffee-brown/20 flex flex-col items-center justify-center p-6">
          <div className="w-16 h-16 rounded-full bg-coffee-brown/10 flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-coffee-brown/40">
              {isLoading ? '...' : index + 1}
            </span>
          </div>
          <p className="text-center font-medium text-coffee-brown/60 text-sm">
            {isLoading ? 'Loading...' : title}
          </p>
        </div>
      )}

      {/* Hover overlay - only show if successfully loaded */}
      {!isLoading && !hasError && (
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <p className="text-white font-medium">{title}</p>
        </div>
      )}
    </>
  )
}