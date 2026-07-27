import Icon, { IconName } from '@/components/Icon'

const TRUST_POINTS = [
  {
    icon: 'tag' as IconName,
    title: 'Transparent, Fixed Pricing',
    desc: 'What we quote is what you pay. No surprise charges at delivery, ever.',
  },
  {
    icon: 'pin' as IconName,
    title: 'GPS-Tracked Moves',
    desc: 'Know exactly where your belongings are at every stage of the move.',
  },
  {
    icon: 'users' as IconName,
    title: 'Trained & Verified Crew',
    desc: 'Background-checked professionals who handle your goods with care.',
  },
  {
    icon: 'shield' as IconName,
    title: 'Insurance Coverage',
    desc: 'Your items are protected end-to-end. Move with complete peace of mind.',
  },
]

export default function WhyUrbanGlide() {
  return (
    <section id="why-us" className="py-24 bg-[#F9FAFB]" aria-labelledby="why-heading">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="text-sm font-bold text-brand-orange uppercase tracking-widest mb-3">Why Urban Glide</p>
          <h2 id="why-heading" className="text-3xl md:text-4xl font-extrabold text-brand-ink font-heading">
            Moving done right. Every time.
          </h2>
          <p className="text-brand-grey-mid mt-3 max-w-lg mx-auto">
            We built Urban Glide to fix everything people hate about moving — hidden costs, unreliable crews, and zero communication.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRUST_POINTS.map((pt, i) => (
            <div
              key={pt.title}
              className="group flex flex-col gap-4 p-6 rounded-2xl border-2 border-brand-grey-border bg-white hover:border-brand-orange hover:shadow-card transition-all duration-300"
            >
              <div className="w-12 h-12 bg-brand-orange-light rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                <Icon name={pt.icon} className="w-6 h-6 text-brand-orange" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold text-brand-ink font-heading text-base">{pt.title}</h3>
                <p className="text-sm text-brand-grey-mid leading-relaxed">{pt.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
