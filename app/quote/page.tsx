import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import QuoteForm from '@/components/form/QuoteForm'
import Icon, { IconName } from '@/components/Icon'

export const metadata: Metadata = {
  title: 'Get Your Free Moving Quote in 2 Minutes | Urban Glide',
  description:
    'Answer a few quick questions and get a fixed, all-inclusive moving quote on WhatsApp. No calls, no hidden charges. Packers & movers across India.',
  robots: { index: false, follow: true }, // ad landing page — keep the homepage as the SEO page
}

const TRUST: { icon: IconName; label: string }[] = [
  { icon: 'pin', label: 'GPS-tracked moves' },
  { icon: 'shield', label: 'Licensed & insured' },
  { icon: 'tag', label: 'No hidden fees' },
]

export default function QuotePage() {
  return (
    <main className="min-h-screen bg-[#F9FAFB] flex flex-col">
      {/* Minimal header — logo only, no distractions */}
      <header className="w-full border-b border-brand-grey-border/50 bg-white/80 backdrop-blur-sm">
        <div className="section-container flex items-center justify-between h-16">
          <Link href="/" aria-label="Urban Glide Home" className="shrink-0">
            <Image
              src="/logo.png"
              alt="Urban Glide — Packers and Movers"
              width={205}
              height={120}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>
          <span className="hidden sm:flex items-center gap-2 text-xs font-bold text-brand-grey-mid uppercase tracking-widest">
            <Icon name="clock" className="w-4 h-4 text-brand-orange" />
            Takes 2 minutes
          </span>
        </div>
      </header>

      {/* Focused form area */}
      <section className="flex-1 w-full py-8 md:py-12">
        <div className="section-container max-w-xl mx-auto">
          {/* Conviction */}
          <div className="text-center mb-6">
            <h1 className="text-3xl md:text-4xl font-extrabold text-brand-ink font-heading leading-tight">
              Get your free moving quote
            </h1>
            <p className="text-brand-grey-mid mt-3 font-medium">
              Answer a few quick questions — we&apos;ll send a fixed, all-inclusive price straight to your
              WhatsApp. No calls, no obligation.
            </p>

            {/* Trust chips */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
              {TRUST.map((t) => (
                <span
                  key={t.label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-brand-grey-border/60 shadow-card px-3 py-1.5 text-xs font-bold text-brand-ink"
                >
                  <Icon name={t.icon} className="w-4 h-4 text-brand-orange" />
                  {t.label}
                </span>
              ))}
            </div>
          </div>

          {/* Form card — the whole point of the page */}
          <div className="bg-white rounded-3xl shadow-premium border border-brand-grey-border/50 p-6 md:p-8 relative">
            <span className="absolute -top-px left-8 right-8 h-1 bg-gradient-to-r from-brand-red to-brand-orange rounded-b-full" />
            <QuoteForm />
          </div>

          <p className="text-center text-xs text-brand-grey-mid/80 mt-5">
            Prefer to talk?{' '}
            <a href="tel:+919022495243" className="text-brand-orange font-semibold">
              Call +91 90224 95243
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}
