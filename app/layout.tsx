import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PT JOKOPI INDONESIA GROUP | Company Profile',
  description:
    'Company profile website of PT JOKOPI INDONESIA GROUP, a Food and Beverage Services company founded in 2018 and headquartered in Keputran, Jawa Timur.',
  keywords: [
    'Jokopi',
    'PT JOKOPI INDONESIA GROUP',
    'Coffee Shop',
    'Food and Beverage',
    'Indonesia',
    'Keputran',
    'Jawa Timur',
  ],
  openGraph: {
    title: 'PT JOKOPI INDONESIA GROUP | Company Profile',
    description:
      'Company profile website of PT JOKOPI INDONESIA GROUP, a Food and Beverage Services company founded in 2018.',
    type: 'website',
    images: [
      {
        url: '/images/jokopi-logo.png',
        width: 800,
        height: 600,
        alt: 'PT JOKOPI INDONESIA GROUP Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PT JOKOPI INDONESIA GROUP | Company Profile',
    description:
      'Company profile website of PT JOKOPI INDONESIA GROUP, a Food and Beverage Services company.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  )
}