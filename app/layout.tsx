import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google'
import './globals.css'

import FloatingWhatsApp from '@/components/FloatingWhatsApp'

/* ─── Fonts: self-hosted via next/font (no render-blocking Google @import) ─── */
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://urbanglide.org'),
  title: 'Packers and Movers in Pune | Household & Office Shifting | Urban Glide',
  description:
    'Urban Glide — trusted packers and movers in Pune, Mumbai & across India. Transparent fixed pricing, GPS-tracked moves, trained crew. Get a free quote on WhatsApp today.',
  keywords: [
    'packers and movers pune',
    'household shifting pune',
    'office relocation pune',
    'car transport pune',
    'packers movers mumbai',
    'urban glide',
    'relocation pune',
    'bike transport pune',
  ],
  alternates: {
    canonical: 'https://urbanglide.org',
  },
  openGraph: {
    title: 'Urban Glide | Trusted Packers & Movers — Pune · Mumbai · Pan-India',
    description:
      'Fixed transparent pricing. GPS-tracked moves. Get a free WhatsApp quote in 2 minutes.',
    url: 'https://urbanglide.org',
    siteName: 'Urban Glide',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Urban Glide | Packers & Movers Pune',
    description: 'Transparent pricing. GPS-tracked. Get a free quote on WhatsApp.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MovingCompany',
    name: 'Urban Glide',
    image: 'https://urbanglide.org/logo.png',
    '@id': 'https://urbanglide.org',
    url: 'https://urbanglide.org',
    telephone: '+919022495243',
    areaServed: ['Pune', 'Mumbai', 'Jalgaon', 'India'],
    description:
      'Trusted packers and movers in Pune, Mumbai & across India. Transparent fixed pricing, GPS-tracked moves, trained crew.',
  }

  return (
    <html lang="en" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
