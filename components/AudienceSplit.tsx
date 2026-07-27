'use client'

import Icon, { IconName } from '@/components/Icon'

export default function AudienceSplit() {
  const scrollToForm = (userType: 'individual' | 'business') => {
    const form = document.getElementById('quote-form')
    if (form) {
      form.scrollIntoView({ behavior: 'smooth', block: 'center' })
      // Optionally could pre-fill the form userType if there was an exposed state,
      // but for now scrolling is sufficient as the form starts by asking User Type.
    }
  }

  return (
    <section className="py-20 bg-[#F9FAFB]" aria-labelledby="audience-heading">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 id="audience-heading" className="text-3xl md:text-4xl font-extrabold text-brand-ink font-heading">
            Who We Serve
          </h2>
          <p className="text-brand-grey-mid mt-3 max-w-lg mx-auto">
            Tailored logistics and relocation solutions for homes and enterprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* B2C Card */}
          <div className="bg-white rounded-3xl p-8 border border-brand-grey-border/60 hover:shadow-card hover:border-brand-orange transition-all duration-300 flex flex-col h-full">
            <div className="w-14 h-14 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-3xl mb-6">
              <Icon name="home" className="w-7 h-7 text-brand-orange" />
            </div>
            <h3 className="text-2xl font-bold text-brand-ink font-heading mb-3">
              Individual & Family
            </h3>
            <p className="text-brand-grey-mid leading-relaxed mb-8 flex-grow">
              Moving houses shouldn&apos;t be stressful. We provide end-to-end packing, safe transport, and unloading for families across India.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-sm text-brand-ink font-medium">
                <span className="text-brand-orange">✓</span> Household Shifting
              </li>
              <li className="flex items-center gap-2 text-sm text-brand-ink font-medium">
                <span className="text-brand-orange">✓</span> Car & Bike Transport
              </li>
              <li className="flex items-center gap-2 text-sm text-brand-ink font-medium">
                <span className="text-brand-orange">✓</span> Personal Courier
              </li>
              <li className="flex items-center gap-2 text-sm text-brand-ink font-medium">
                <span className="text-brand-orange">✓</span> Storage & Warehousing
              </li>
            </ul>
            <button 
              onClick={() => scrollToForm('individual')}
              className="w-full btn-primary py-3 justify-center"
            >
              Get a Home Quote →
            </button>
          </div>

          {/* B2B Card */}
          <div className="bg-brand-ink text-white rounded-3xl p-8 shadow-xl flex flex-col h-full relative overflow-hidden group">
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:bg-brand-orange/10 transition-colors duration-500" />
            
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-3xl mb-6">
                <Icon name="building" className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold font-heading mb-3">
                Business & Corporate
              </h3>
              <p className="text-white/70 leading-relaxed mb-8 flex-grow">
                Reliable logistics for your company. From office relocations with zero downtime to bulk freight and employee transfers.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm font-medium">
                  <span className="text-brand-orange">✓</span> Office Relocation
                </li>
                <li className="flex items-center gap-2 text-sm font-medium">
                  <span className="text-brand-orange">✓</span> Employee Relocation
                </li>
                <li className="flex items-center gap-2 text-sm font-medium">
                  <span className="text-brand-orange">✓</span> Corporate Courier & Freight
                </li>
                <li className="flex items-center gap-2 text-sm font-medium">
                  <span className="text-brand-orange">✓</span> Dedicated Account Manager
                </li>
              </ul>
              <button 
                onClick={() => scrollToForm('business')}
                className="w-full bg-white text-brand-ink hover:bg-gray-100 font-bold font-heading text-sm py-3 px-6 rounded-xl transition-colors duration-200"
              >
                Get a Corporate Quote →
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
