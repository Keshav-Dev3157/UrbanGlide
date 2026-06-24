import QuoteForm from './form/QuoteForm'
import Image from 'next/image'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#F9FAFB]"
      aria-labelledby="hero-heading"
    >
      <div className="section-container w-full relative z-10">
        
        {/* Symbolic transit path pointing into the form (Desktop Only) */}
        <div className="hidden xl:block absolute left-[45%] top-[20%] w-[350px] h-[200px] pointer-events-none z-0 opacity-80" aria-hidden="true">
          <svg viewBox="0 0 350 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-brand-orange overflow-visible">
            {/* The sweeping dashed path */}
            <path d="M10,180 C120,180 180,40 330,40" stroke="currentColor" strokeWidth="2.5" strokeDasharray="8 8" strokeLinecap="round" opacity="0.3" className="animate-pulse" />
            
            {/* Airplane flying into the form */}
            <g transform="translate(325, 30) rotate(20)">
              <path d="M22 2L11 22L15 13L22 2Z" fill="currentColor" />
              <path d="M22 2L2 11L11 15L22 2Z" fill="currentColor" opacity="0.8"/>
            </g>

            {/* Delivery Truck on the path */}
            <g transform="translate(130, 95) rotate(-35)">
              <rect x="0" y="8" width="24" height="14" rx="2" fill="currentColor" opacity="0.9"/>
              <rect x="26" y="12" width="10" height="10" rx="2" fill="currentColor" />
              <circle cx="8" cy="24" r="3" fill="#0D0D0D"/>
              <circle cx="28" cy="24" r="3" fill="#0D0D0D"/>
              <path d="M26 15h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </g>

            {/* Small moving box */}
            <g transform="translate(40, 165) rotate(-10)">
              <rect x="0" y="0" width="12" height="12" rx="1" fill="currentColor" opacity="0.6"/>
              <line x1="0" y1="4" x2="12" y2="4" stroke="white" strokeWidth="1" opacity="0.5"/>
            </g>
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">

          {/* ── Left: Conviction (7 cols) ── */}
          <div className="lg:col-span-7 space-y-8 animate-fade-up pr-0 lg:pr-10">
            {/* H1 */}
            <h1
              id="hero-heading"
              className="text-5xl md:text-6xl lg:text-[4rem] font-extrabold text-brand-ink font-heading leading-[1.1] tracking-tight"
            >
              Seamless Moving, <br className="hidden md:block"/>
              Stress-Free Journey. <br />
              <span className="text-gradient">Trust Urban Glide.</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl text-brand-grey-mid leading-relaxed max-w-xl font-medium">
              Your reliable moving partner in the city. Licensed, Insured, and Highly Rated. No hidden charges. Ever.
            </p>

            {/* Trust Badges Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
              {/* Google Reviews Badge */}
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-card border border-brand-grey-border/30 hover:shadow-card-hover transition-shadow">
                <div className="w-10 h-10 shrink-0 flex items-center justify-center bg-gray-50 rounded-full">
                  <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-brand-grey-mid uppercase tracking-wide">Google Rating</p>
                  <p className="text-sm font-bold text-brand-ink flex items-center gap-1">
                    4.9 
                    <span className="text-[#FBBC05] text-xs">★★★★★</span>
                  </p>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-card border border-brand-grey-border/30 hover:shadow-card-hover transition-shadow">
                <div className="w-10 h-10 shrink-0 flex items-center justify-center bg-blue-50 text-blue-600 rounded-full">
                  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-brand-grey-mid uppercase tracking-wide">Accredited</p>
                  <p className="text-sm font-bold text-brand-ink leading-tight">Licensed & <br/>Insured</p>
                </div>
              </div>

              {/* No Hidden Fees Badge */}
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-card border border-brand-grey-border/30 hover:shadow-card-hover transition-shadow">
                <div className="w-10 h-10 shrink-0 flex items-center justify-center bg-orange-50 text-brand-orange rounded-full">
                  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-brand-grey-mid uppercase tracking-wide">Guarantee</p>
                  <p className="text-sm font-bold text-brand-ink leading-tight">No Hidden <br/>Fees</p>
                </div>
              </div>
            </div>

            {/* Testimonial Snippet */}
            <div className="inline-flex items-center gap-4 p-4 bg-white rounded-2xl shadow-premium border border-brand-grey-border/20 mt-4 relative overflow-hidden group hover:shadow-card-hover transition-all">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"/>
              <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden shrink-0 relative z-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://i.pravatar.cc/100?img=47" alt="Customer" className="w-full h-full object-cover" />
              </div>
              <div className="relative z-10">
                <p className="text-sm text-brand-ink italic font-medium leading-snug">
                  &quot;Urban Glide made our move incredibly easy! Efficient, friendly, and exactly as quoted.&quot;
                </p>
                <p className="text-xs text-brand-grey-mid font-bold mt-1">— Sarah L., Pune to Mumbai</p>
              </div>
            </div>
          </div>

          {/* ── Right: Premium Form Card (5 cols) ── */}
          <div className="lg:col-span-5 w-full max-w-lg mx-auto lg:mx-0 animate-slide-in-right relative">
            
            {/* Ambient Lighting Spheres */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-orange/10 blur-[100px] rounded-full pointer-events-none animate-slow-pulse -z-10" />
            <div className="absolute top-0 right-0 w-[80%] h-[80%] bg-[#CC1A00]/5 blur-[80px] rounded-full pointer-events-none -z-10" />

            <div
              id="quote-form"
              className="glass-card rounded-[2rem] shadow-premium p-7 md:p-9 relative z-20"
            >
              {/* Form Header */}
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold text-brand-ink font-heading leading-tight">Get Your Free Moving Quote Now</h2>
                <p className="text-sm text-brand-grey-mid mt-1.5 font-medium">Takes 2 mins. Zero obligation.</p>
              </div>
              <QuoteForm />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
