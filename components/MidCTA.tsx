'use client'

export default function MidCTA() {
  const scrollToForm = () => {
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <section
      className="py-16 bg-gradient-to-br from-brand-ink via-[#1a1a1a] to-brand-ink relative overflow-hidden"
      aria-label="Get started"
    >
      {/* Orange glow blob */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="section-container relative z-10 text-center">
        <p className="text-sm font-bold text-brand-orange uppercase tracking-widest mb-4">
          Ready to move?
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white font-heading mb-4">
          Get a fixed quote in 2 minutes.
        </h2>
        <p className="text-white/60 mb-8 max-w-md mx-auto">
          No calls. No haggling. Just a clear, honest price — sent straight to your WhatsApp.
        </p>
        <button
          id="mid-cta-btn"
          onClick={scrollToForm}
          className="btn-primary text-lg py-4 px-10"
        >
          Get My Free Quote on WhatsApp →
        </button>
        <p className="text-xs text-white/30 mt-4">
          +91 90224 95243 · Serving all major cities across India
        </p>
      </div>
    </section>
  )
}
