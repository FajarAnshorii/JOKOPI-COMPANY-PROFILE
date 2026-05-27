'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Instagram } from 'lucide-react'
import { companyData } from '@/data/company'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-coffee-cream/95 backdrop-blur-md border-b border-coffee-warm"
    >
      <div className="max-w-container mx-auto px-6 md:px-10 lg:px-16 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-white p-0.5 border border-coffee-warm/40">
              <Image
                src="/images/jokopi-logo.png"
                alt="Jokopi Logo"
                fill
                className="object-contain p-0.5"
                priority
              />
            </div>
            <span className="text-lg md:text-xl font-bold text-coffee-black tracking-tight">
              JOKOPI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {companyData.navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative text-sm font-medium transition-colors duration-200 pb-1 ${
                  isActive(item.href)
                    ? 'text-coffee-black font-semibold'
                    : 'text-coffee-charcoal hover:text-coffee-brown'
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-coffee-brown rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            <a
              href={companyData.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-coffee-black text-white text-sm font-medium rounded-lg transition-all duration-300 hover:bg-coffee-charcoal focus:outline-none focus:ring-2 focus:ring-coffee-brown focus:ring-offset-2"
            >
              <Instagram size={16} className="mr-2" />
              Instagram
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-coffee-black hover:bg-coffee-warm rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-coffee-cream border-t border-coffee-warm overflow-hidden"
          >
            <div className="px-6 py-6 space-y-1">
              {companyData.navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'bg-coffee-warm text-coffee-black font-semibold'
                      : 'text-coffee-charcoal hover:bg-coffee-warm hover:text-coffee-black'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={companyData.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 mt-4 px-4 py-3 bg-coffee-black text-white text-sm font-medium rounded-lg"
              >
                <Instagram size={16} />
                Visit Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}