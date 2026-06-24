'use client'

import Image from 'next/image'

export default function Footer() {
  const scrollToForm = () => {
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <footer className="bg-brand-ink text-white pt-14 pb-8" role="contentinfo">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Col 1 — Brand */}
          <div className="space-y-4">
            <Image
              src="/logo.png"
              alt="Urban Glide"
              width={140}
              height={52}
              className="h-10 w-auto object-contain brightness-0 invert"
            />
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Trusted packers & movers across Pune, Mumbai & India. Fixed pricing. GPS-tracked. Stress-free.
            </p>
            <div className="flex gap-3">
              {['Fast Delivery', 'Reliable', 'Tracked', 'Insured'].map((tag) => (
                <span key={tag} className="text-xs text-white/40 font-medium">{tag}</span>
              ))}
            </div>
          </div>

          {/* Col 2 — Contact */}
          <div className="space-y-4">
            <h3 className="font-bold text-white font-heading">Contact Us</h3>
            <div className="space-y-3">
              <a
                href="tel:+919022495243"
                className="flex items-center gap-2.5 text-sm text-white/70 hover:text-white transition-colors group"
              >
                <span className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-brand-orange transition-colors" aria-hidden="true">📞</span>
                +91 90224 95243
              </a>
              <a
                href="https://wa.me/919022495243"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-white/70 hover:text-white transition-colors group"
              >
                <span className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-green-600 transition-colors" aria-hidden="true">💬</span>
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Col 3 — Cities + CTA */}
          <div className="space-y-4">
            <h3 className="font-bold text-white font-heading">We Serve</h3>
            <div className="flex flex-wrap gap-2">
              {['Pune', 'Mumbai', 'Jalgaon', 'Pan-India'].map((city) => (
                <span key={city} className="text-xs text-white/60 bg-white/10 px-3 py-1 rounded-full">{city}</span>
              ))}
            </div>
            <button
              onClick={scrollToForm}
              className="btn-primary text-sm py-2.5 px-5"
            >
              Get Free Quote →
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Urban Glide. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Packers & Movers · Pune · Mumbai · Jalgaon · Pan-India
          </p>
        </div>
      </div>
    </footer>
  )
}
