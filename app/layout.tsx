import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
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
  openGraph: {
    title: 'Urban Glide | Trusted Packers & Movers — Pune · Mumbai · Pan-India',
    description:
      'Fixed transparent pricing. GPS-tracked moves. Get a free WhatsApp quote in 2 minutes.',
    url: 'https://urbanglide.in',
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
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
