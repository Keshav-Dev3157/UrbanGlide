import QuoteForm from './form/QuoteForm'
import Icon, { IconName } from './Icon'

const BADGES: { icon: IconName; label: string }[] = [
  { icon: 'pin', label: 'GPS-tracked moves' },
  { icon: 'shield', label: 'Licensed & insured' },
  { icon: 'tag', label: 'No hidden fees' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-28 overflow-hidden bg-[#F9FAFB]"
      aria-labelledby="hero-heading"
    >
      <div className="section-container w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10 items-start relative z-10">

          {/* ── Block A: Conviction (headline) ── */}
          <div className="order-1 lg:col-start-1 lg:col-span-7 lg:row-start-1 space-y-6 animate-fade-up lg:pr-10">
            {/* Eyebrow — pan-India, no single-city framing */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-brand-grey-border/60 shadow-card px-3.5 py-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-slow-pulse" aria-hidden="true" />
              <span className="text-xs font-bold text-brand-ink font-heading tracking-wide">
                Professional Packers &amp; Movers · Across India
              </span>
            </div>

            {/* H1 */}
            <h1
              id="hero-heading"
              className="text-[2.75rem] leading-[1.05] md:text-6xl lg:text-[4rem] font-extrabold text-brand-ink font-heading tracking-tight"
            >
              Seamless Moving, <br className="hidden md:block"/>
              Stress-Free Journey. <br />
              <span className="text-gradient">Trust Urban Glide.</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl text-brand-grey-mid leading-relaxed max-w-xl font-medium">
              Your reliable moving partner. Licensed, insured, and fully transparent — a fixed quote on
              WhatsApp with no hidden charges. Ever.
            </p>

            {/* Feature pills (compact — true service promises) */}
            <ul className="flex flex-wrap gap-2.5 pt-1">
              {BADGES.map((b) => (
                <li
                  key={b.label}
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-brand-grey-border/60 shadow-card px-3.5 py-2 text-sm font-bold text-brand-ink"
                >
                  <Icon name={b.icon} className="w-[18px] h-[18px] text-brand-orange" />
                  {b.label}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Block C: The Form (mobile: 2nd · desktop: right, spans both rows) ── */}
          <div className="order-2 lg:order-none w-full max-w-lg mx-auto lg:mx-0 lg:col-start-8 lg:col-span-5 lg:row-start-1 lg:row-span-2 animate-slide-in-right relative">

            {/* Ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-orange/10 blur-[100px] rounded-full pointer-events-none animate-slow-pulse -z-10" />

            {/* "Start here" cue */}
            <div className="flex justify-center lg:justify-start mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-ink text-white text-xs font-bold font-heading uppercase tracking-widest px-3.5 py-1.5 shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-slow-pulse" aria-hidden="true" />
                Start here — it&apos;s free
              </span>
            </div>

            <div
              id="quote-form"
              className="bg-white rounded-[2rem] shadow-premium ring-1 ring-brand-orange/15 border border-brand-grey-border/50 p-6 md:p-8 relative z-20 overflow-hidden"
            >
              {/* Top accent bar */}
              <span className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-red to-brand-orange" aria-hidden="true" />

              {/* Form header */}
              <div className="mb-6 pt-1">
                <h2 className="text-2xl font-extrabold text-brand-ink font-heading leading-tight">
                  Get your free moving quote
                </h2>
                <p className="text-sm text-brand-grey-mid mt-1.5 font-medium flex items-center gap-1.5">
                  <Icon name="clock" className="w-4 h-4 text-brand-orange" />
                  Takes 2 mins · Zero obligation
                </p>
              </div>
              <QuoteForm />
            </div>
          </div>

          {/* ── Block B: Social proof — PLACEHOLDER (mobile: 3rd · desktop: below headline) ── */}
          <div className="order-3 lg:order-none lg:col-start-1 lg:col-span-7 lg:row-start-2 lg:pr-10 space-y-3">
            <div className="flex items-center gap-2.5">
              <p className="text-xs font-bold text-brand-grey-mid uppercase tracking-widest">
                What our clients say
              </p>
              <span className="ph-tag">Add real data</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {[0, 1].map((i) => (
                <div key={i} className="ph-slot p-4">
                  <div className="flex gap-0.5 text-brand-grey-border" aria-hidden="true">
                    {'★★★★★'.split('').map((s, j) => (
                      <span key={j} className="text-sm">{s}</span>
                    ))}
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-2.5 rounded bg-brand-grey-border/60 w-full" />
                    <div className="h-2.5 rounded bg-brand-grey-border/45 w-4/5" />
                  </div>
                  <div className="flex items-center gap-2.5 mt-4">
                    <div className="w-8 h-8 rounded-full bg-brand-grey-border/60" />
                    <div className="space-y-1.5">
                      <div className="h-2 w-20 rounded bg-brand-grey-border/60" />
                      <div className="h-1.5 w-14 rounded bg-brand-grey-border/45" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-brand-grey-mid/80 leading-relaxed">
              Placeholder — real customer name, move type &amp; city go here. We&apos;ll add verified
              Google reviews once your first moves are complete.
            </p>
          </div>

        </div>
      </div>

      {/* ── Brand strip — PLACEHOLDER (awaiting real client logos) ── */}
      <div className="absolute bottom-0 left-0 right-0 w-full bg-brand-ink border-t border-white/10 py-3.5 overflow-hidden z-20">
        <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <p className="text-xs text-white/50 font-bold uppercase tracking-widest whitespace-nowrap">
              Trusted by businesses
            </p>
            <span className="ph-tag">Add real data</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-7 w-24 rounded-md border border-dashed border-white/25 bg-white/5 flex items-center justify-center"
              >
                <span className="text-[10px] text-white/35 font-semibold uppercase tracking-wide">Client logo</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
