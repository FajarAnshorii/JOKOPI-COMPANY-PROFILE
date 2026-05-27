'use client'

import { motion } from 'framer-motion'
import { MapPin, Calendar, ArrowRight, MessageCircle } from 'lucide-react'
import { companyData } from '@/data/company'

export default function ContactContent() {
  return (
    <section className="bg-coffee-cream py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16">
        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-coffee-black text-center mb-12">
            Informasi Kontak
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl p-8 border border-coffee-warm/50"
            >
              <div className="p-4 bg-coffee-cream rounded-xl w-fit mb-4">
                <MapPin size={24} className="text-coffee-brown" />
              </div>
              <h3 className="font-bold text-coffee-black text-lg mb-2">Headquarters</h3>
              <p className="text-coffee-charcoal">{companyData.name}</p>
              <p className="text-coffee-charcoal">{companyData.headquarters}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl p-8 border border-coffee-warm/50"
            >
              <div className="p-4 bg-coffee-cream rounded-xl w-fit mb-4">
                <Calendar size={24} className="text-coffee-brown" />
              </div>
              <h3 className="font-bold text-coffee-black text-lg mb-2">Berdiri Sejak</h3>
              <p className="text-coffee-charcoal">{companyData.founded}</p>
              <p className="text-coffee-brown text-sm mt-1">Food & Beverage Services</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-2xl p-8 border border-coffee-warm/50"
            >
              <div className="p-4 bg-coffee-cream rounded-xl w-fit mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-coffee-brown">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </div>
              <h3 className="font-bold text-coffee-black text-lg mb-2">Instagram</h3>
              <p className="text-coffee-charcoal">@{companyData.instagram.username}</p>
              <a
                href={companyData.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-coffee-brown text-sm mt-1 inline-flex items-center gap-1 hover:underline"
              >
                Kunjungi Profil
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-coffee-black rounded-3xl p-8 md:p-12 text-center"
        >
          <div className="p-4 bg-coffee-brown/20 rounded-full w-fit mx-auto mb-6">
            <MessageCircle size={32} className="text-coffee-brown" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Bangun cerita bersama Jokopi.
          </h2>
          <p className="text-coffee-warm/80 text-lg mb-8 max-w-2xl mx-auto">
            Ikuti perjalanan Jokopi melalui kanal resmi Instagram dan temukan pengalaman
            kopi yang dekat dengan budaya, cerita, dan komunitas.
          </p>
          <a
            href={companyData.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-coffee-brown text-white font-semibold rounded-xl hover:bg-coffee-accent transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
            Visit Instagram
            <ArrowRight size={20} />
          </a>
        </motion.div>

        {/* Hashtag Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-coffee-warm/60 text-sm uppercase tracking-wider mb-4">
            Ikuti hashtag kami
          </p>
          <p className="text-2xl md:text-3xl font-bold text-coffee-brown">
            {companyData.hashtag}
          </p>
        </motion.div>
      </div>
    </section>
  )
}