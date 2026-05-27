'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Building2, Users, UserPlus, MapPin, Calendar, Sparkles, ArrowRight } from 'lucide-react'
import { companyData } from '@/data/company'

export default function OverviewContent() {
  const overviewItems = [
    { label: 'Industry', value: companyData.industry, icon: Building2 },
    { label: 'Company Size', value: companyData.companySize, icon: Users },
    { label: 'Associated Members', value: `${companyData.associatedMembers}+`, icon: UserPlus },
    { label: 'Headquarters', value: companyData.headquarters, icon: MapPin },
    { label: 'Founded', value: String(companyData.founded), icon: Calendar },
    { label: 'Specialties', value: companyData.serviceCategories.join(', '), icon: Sparkles },
  ]

  return (
    <section className="bg-coffee-cream py-20 md:py-28">
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-coffee-black mb-4">
            Informasi Perusahaan
          </h2>
          <p className="text-coffee-charcoal max-w-2xl mx-auto">
            Data dan informasi mengenai profil perusahaan Jokopi Indonesia Group.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {overviewItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 md:p-8 border border-coffee-warm/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-coffee-cream rounded-xl">
                  <item.icon size={24} className="text-coffee-brown" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-coffee-brown font-medium uppercase tracking-wider mb-1">
                    {item.label}
                  </p>
                  <p className="text-lg font-semibold text-coffee-black leading-tight">
                    {item.value}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Company Facts Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-coffee-black rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-10">
            Fakta Perusahaan
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {companyData.companyFacts.map((fact, index) => {
              const isLongValue = fact.value.length > 15
              const isHashtag = fact.value.startsWith('#')
              return (
                <motion.div
                  key={fact.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center p-6 bg-coffee-charcoal/50 rounded-2xl border border-coffee-warm/10 flex flex-col justify-between min-h-[140px] transition-all duration-300 hover:border-coffee-brown/30 hover:shadow-lg hover:-translate-y-1"
                >
                  <p className="text-xs text-coffee-brown font-semibold uppercase tracking-wider mb-2">
                    {fact.label}
                  </p>
                  <p className={`font-bold text-white leading-tight ${
                    isHashtag 
                      ? 'text-base md:text-lg break-all text-gradient' 
                      : isLongValue 
                        ? 'text-lg md:text-xl' 
                        : 'text-2xl md:text-3xl'
                  }`}>
                    {fact.value}
                  </p>
                </motion.div>
              )
            })}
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
            href="/story"
            className="inline-flex items-center gap-2 px-8 py-4 bg-coffee-black text-white font-semibold rounded-xl hover:bg-coffee-charcoal transition-colors"
          >
            Tentang Jokopi
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}