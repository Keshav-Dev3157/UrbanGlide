const CITIES = [
  { name: 'Pune', desc: 'Our home base — serving all areas of Pune including Hinjawadi, Kothrud, Baner & more.' },
  { name: 'Mumbai', desc: 'Full coverage across Mumbai, Thane, Navi Mumbai & the Western suburbs.' },
  { name: 'Jalgaon', desc: 'Reliable service connecting Jalgaon to major metros across Maharashtra.' },
  { name: 'Pan-India', desc: 'Long-distance moves to any city across India — fully tracked, door to door.' },
]

export default function Coverage() {
  return (
    <section id="coverage" className="py-24 bg-[#F9FAFB]" aria-labelledby="coverage-heading">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="text-sm font-bold text-brand-orange uppercase tracking-widest mb-3">Coverage Areas</p>
          <h2 id="coverage-heading" className="text-3xl md:text-4xl font-extrabold text-brand-ink font-heading">
            Pune · Mumbai · Jalgaon · Pan-India
          </h2>
          <p className="text-brand-grey-mid mt-3 max-w-lg mx-auto">
            Reliable packers and movers serving Pune, Mumbai, Jalgaon and all major cities across India.
            Household shifting, car transport, office relocation — wherever you&apos;re going, we go there.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CITIES.map((city) => (
            <div
              key={city.name}
              className="p-5 rounded-2xl border-2 border-brand-grey-border bg-brand-grey-light hover:border-brand-orange hover:bg-brand-orange-light transition-all duration-300 group"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg" aria-hidden="true">📍</span>
                <h3 className="font-bold text-brand-ink font-heading group-hover:text-brand-orange transition-colors">
                  {city.name}
                </h3>
              </div>
              <p className="text-sm text-brand-grey-mid leading-relaxed">{city.desc}</p>
            </div>
          ))}
        </div>

        {/* SEO text block */}
        <div className="mt-10 p-6 bg-brand-grey-light rounded-2xl text-sm text-brand-grey-mid leading-relaxed">
          <p>
            Urban Glide offers professional <strong className="text-brand-ink">packers and movers in Pune</strong>,{' '}
            <strong className="text-brand-ink">household shifting in Mumbai</strong>,{' '}
            <strong className="text-brand-ink">office relocation services</strong>, and{' '}
            <strong className="text-brand-ink">car transport across India</strong>. We serve routes like{' '}
            Pune to Mumbai, Pune to Bangalore, Mumbai to Delhi, and all pan-India destinations with fixed, transparent pricing.
          </p>
        </div>
      </div>
    </section>
  )
}
