import Icon, { IconName } from '@/components/Icon'

const REACH: { icon: IconName; name: string; desc: string }[] = [
  { icon: 'globe', name: 'Pan-India Reach', desc: 'Door-to-door moves to any city across India — one team, end to end.' },
  { icon: 'truck', name: 'Door-to-Door', desc: 'Our crew and vehicles come to you — packing at pickup, unpacking at drop.' },
  { icon: 'route', name: 'Intercity & Local', desc: 'Short local shifts or long-distance relocations — handled with the same care.' },
  { icon: 'pin', name: 'Fully Tracked', desc: 'Every move is GPS-tracked, so you always know where your belongings are.' },
]

export default function Coverage() {
  return (
    <section id="coverage" className="py-24 bg-[#F9FAFB]" aria-labelledby="coverage-heading">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="text-sm font-bold text-brand-orange uppercase tracking-widest mb-3">Coverage</p>
          <h2 id="coverage-heading" className="text-3xl md:text-4xl font-extrabold text-brand-ink font-heading">
            Wherever you&apos;re going, we go there.
          </h2>
          <p className="text-brand-grey-mid mt-3 max-w-lg mx-auto">
            Professional packers and movers operating across India — household shifting, car transport and
            office relocation, with fixed, transparent pricing on every route.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {REACH.map((item) => (
            <div
              key={item.name}
              className="p-5 rounded-2xl border-2 border-brand-grey-border bg-brand-grey-light hover:border-brand-orange hover:bg-brand-orange-light transition-all duration-300 group"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <Icon name={item.icon} className="w-5 h-5 text-brand-orange" />
                <h3 className="font-bold text-brand-ink font-heading group-hover:text-brand-orange transition-colors">
                  {item.name}
                </h3>
              </div>
              <p className="text-sm text-brand-grey-mid leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 bg-brand-grey-light rounded-2xl text-sm text-brand-grey-mid leading-relaxed">
          <p>
            Urban Glide offers professional <strong className="text-brand-ink">packers and movers across India</strong> —{' '}
            <strong className="text-brand-ink">household shifting</strong>,{' '}
            <strong className="text-brand-ink">office relocation</strong>, and{' '}
            <strong className="text-brand-ink">car &amp; bike transport</strong> — for both local and
            long-distance moves, with fixed, transparent pricing and no hidden charges.
          </p>
        </div>
      </div>
    </section>
  )
}
