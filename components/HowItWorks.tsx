import Icon, { IconName } from '@/components/Icon'

const STEPS = [
  {
    number: '01',
    icon: 'clipboard' as IconName,
    title: 'Tell us about your move',
    desc: 'Fill our quick 2-minute form — services, location, date, and volume. No calls needed.',
  },
  {
    number: '02',
    icon: 'chat' as IconName,
    title: 'Get a fixed quote on WhatsApp',
    desc: 'We send you a transparent, all-inclusive price. No hidden charges. No surprises.',
  },
  {
    number: '03',
    icon: 'truck' as IconName,
    title: 'We handle everything',
    desc: 'Trained, verified crew. GPS-tracked move. On-time delivery, every time.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white" aria-labelledby="hiw-heading">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="text-sm font-bold text-brand-orange uppercase tracking-widest mb-3">The Process</p>
          <h2 id="hiw-heading" className="text-3xl md:text-4xl font-extrabold text-brand-ink font-heading">
            Simple. Transparent. Stress-free.
          </h2>
          <p className="text-brand-grey-mid mt-3 max-w-lg mx-auto">
            From quote to delivery, here&apos;s exactly what happens when you move with Urban Glide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative">
          {/* Connector line (desktop only) */}
          <div
            className="hidden md:block absolute top-12 left-[calc(16.666%+1.5rem)] right-[calc(16.666%+1.5rem)] h-0.5 bg-gradient-to-r from-brand-orange/20 via-brand-orange to-brand-orange/20"
            aria-hidden="true"
          />

          {STEPS.map((step, i) => (
            <div
              key={step.number}
              className="relative flex flex-col items-center text-center gap-4 p-6 bg-white rounded-2xl shadow-card border border-brand-grey-border/40"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Step number badge */}
              <div className="relative">
                <div className="w-14 h-14 bg-brand-orange-light rounded-2xl flex items-center justify-center text-2xl">
                  <Icon name={step.icon} className="w-7 h-7 text-brand-orange" />
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-brand-orange text-white text-xs font-bold rounded-full flex items-center justify-center font-heading">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-lg font-bold text-brand-ink font-heading">{step.title}</h3>
              <p className="text-sm text-brand-grey-mid leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
