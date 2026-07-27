'use client'

import Icon, { IconName } from '@/components/Icon'

const SERVICES = [
  {
    icon: 'home' as IconName,
    title: 'Household Shifting',
    desc: 'Complete home packing, loading, transport & unloading.',
    keywords: 'household shifting pune',
  },
  {
    icon: 'car' as IconName,
    title: 'Car & Bike Transport',
    desc: 'Safe, enclosed vehicle transport. Pan-India coverage.',
    keywords: 'car bike transport pune',
  },
  {
    icon: 'building' as IconName,
    title: 'Office Relocation',
    desc: 'Seamless office moves — IT, furniture, minimal downtime.',
    keywords: 'office relocation pune',
  },
  {
    icon: 'users' as IconName,
    title: 'Employee Relocation',
    desc: 'End-to-end staff relocation for corporates & HR teams.',
    keywords: 'employee relocation services',
  },
  {
    icon: 'box' as IconName,
    title: 'Warehousing & Storage',
    desc: 'Secure, climate-safe storage. Flexible durations.',
    keywords: 'warehousing storage pune',
  },
  {
    icon: 'mail' as IconName,
    title: 'Domestic & International Courier',
    desc: 'Fast, tracked delivery across India and worldwide.',
    keywords: 'domestic international courier',
  },
]

export default function Services() {
  const scrollToForm = () => {
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <section id="services" className="py-24 bg-white" aria-labelledby="services-heading">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="text-sm font-bold text-brand-orange uppercase tracking-widest mb-3">What We Move</p>
          <h2 id="services-heading" className="text-3xl md:text-4xl font-extrabold text-brand-ink font-heading">
            Every kind of move, handled.
          </h2>
          <p className="text-brand-grey-mid mt-3 max-w-lg mx-auto">
            From a single bike to a full office — Urban Glide has the crew, the vehicles, and the experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((svc) => (
            <button
              key={svc.title}
              onClick={scrollToForm}
              className="group flex flex-col items-start gap-4 p-6 rounded-2xl bg-white border border-brand-grey-border/60 hover:border-brand-orange hover:shadow-card text-left transition-all duration-300 cursor-pointer h-full"
              aria-label={`Get a quote for ${svc.title}`}
            >
              <div className="flex w-full items-start gap-4">
                <div className="w-11 h-11 bg-brand-orange-light rounded-xl flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform duration-200">
                  <Icon name={svc.icon} className="w-6 h-6 text-brand-orange" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-brand-ink font-heading text-base group-hover:text-brand-orange transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-brand-grey-mid mt-1 leading-relaxed">{svc.desc}</p>
                </div>
              </div>
              <div className="mt-auto w-full flex items-center justify-between pt-4 border-t border-brand-grey-border/30">
                <span className="text-xs font-bold text-brand-orange bg-brand-orange-light px-2.5 py-1 rounded-md group-hover:bg-brand-orange group-hover:text-white transition-colors">
                  Get a free quote →
                </span>
                <svg
                  className="text-brand-grey-border group-hover:text-brand-orange transition-colors"
                  width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
                >
                  <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>
          ))}
        </div>

        <div className="text-center mt-10">
          <button onClick={scrollToForm} className="btn-primary px-8 py-3.5">
            Get a Free Quote for Any Service →
          </button>
        </div>
      </div>
    </section>
  )
}
