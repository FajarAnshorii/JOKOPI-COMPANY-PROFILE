'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Calendar } from 'lucide-react'
import { companyData } from '@/data/company'

export default function Footer() {
  return (
    <footer className="bg-coffee-charcoal py-16 md:py-20">
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Column 1 - Logo & Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white p-1 border border-coffee-warm/20">
                <Image
                  src="/images/jokopi-logo.png"
                  alt="Jokopi Logo"
                  fill
                  className="object-contain p-0.5"
                />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                JOKOPI
              </span>
            </Link>
            <p className="text-coffee-warm/60 text-sm leading-relaxed mb-6">
              {companyData.name}
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-coffee-warm/80 text-sm">
                <MapPin size={16} className="text-coffee-brown" />
                <span>{companyData.headquarters}</span>
              </div>
              <div className="flex items-center gap-3 text-coffee-warm/80 text-sm">
                <Calendar size={16} className="text-coffee-brown" />
                <span>Berdiri sejak {companyData.founded}</span>
              </div>
            </div>
          </div>

          {/* Column 2 - Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-6">Navigasi</h4>
            <ul className="space-y-3">
              {companyData.navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-coffee-warm/60 hover:text-coffee-brown transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Tautan Cepat</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={companyData.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-coffee-warm/60 hover:text-coffee-brown transition-colors text-sm flex items-center gap-2"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                  @{companyData.instagram.username}
                </a>
              </li>
              <li>
                <span className="text-coffee-warm/40 text-xs">
                  {companyData.hashtag}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4 - Connect */}
          <div>
            <h4 className="text-white font-semibold mb-6">Terhubung</h4>
            <a
              href={companyData.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-coffee-brown text-white text-sm font-medium rounded-lg hover:bg-coffee-accent transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
              Follow Instagram
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-coffee-warm/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-coffee-warm/40 text-sm text-center md:text-left">
              &copy; 2026 {companyData.name}. All rights reserved.
            </p>
            <p className="text-coffee-warm/30 text-xs">
              {companyData.brandName}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}