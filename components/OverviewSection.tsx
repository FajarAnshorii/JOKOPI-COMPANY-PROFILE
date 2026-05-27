'use client'

import { motion } from 'framer-motion'
import { Building2, Users, UserPlus, MapPin, Calendar, Sparkles } from 'lucide-react'
import { companyData } from '@/data/company'

const iconMap: Record<string, React.ElementType<any>> = {
  Building2,
  Users,
  UserPlus,
  MapPin,
  Calendar,
  Sparkles,
}

export default function OverviewSection() {
  const overviewItems = [
    { label: 'Industry', value: companyData.industry, icon: 'Building2' },
    { label: 'Company Size', value: companyData.companySize, icon: 'Users' },
    { label: 'Associated Members', value: `${companyData.associatedMembers}+`, icon: 'UserPlus' },
    { label: 'Headquarters', value: companyData.headquarters, icon: 'MapPin' },
    { label: 'Founded', value: String(companyData.founded), icon: 'Calendar' },
    {
      label: 'Specialties',
      value: companyData.serviceCategories.join(', '),
      icon: 'Sparkles',
    },
  ]

  return (
    <section id="overview" className="bg-coffee-warm py-20 md:py-24">
      <div className="max-w-container mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-coffee-brown font-medium tracking-wider uppercase text-sm mb-3">
            Company Overview
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-coffee-black">
            Informasi Perusahaan
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {overviewItems.map((item, index) => {
            const Icon = iconMap[item.icon] as any
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 md:p-8 card-hover border border-coffee-warm/50"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-coffee-cream rounded-xl">
                    <Icon size={24} className="text-coffee-brown" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-coffee-brown font-medium uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="text-lg font-semibold text-coffee-black leading-tight">
                      {item.value}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
