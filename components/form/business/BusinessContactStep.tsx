'use client'

import { QuoteFormData } from '../whatsapp'

interface BusinessContactStepProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onSubmit: () => void
  onBack: () => void
  isSubmitting?: boolean
}

export default function BusinessContactStep({
  data,
  onChange,
  onSubmit,
  onBack,
  isSubmitting,
}: BusinessContactStepProps) {
  const nameOk = !!data.name?.trim()
  const phoneOk = !!data.phone && /^[6-9]\d{9}$/.test(data.phone.replace(/\s/g, ''))
  const canSubmit = nameOk && phoneOk

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Last step — your contact info</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Your quote will be sent on WhatsApp</p>
      </div>

      <div className="space-y-3">
        {/* Full Name */}
        <div>
          <label htmlFor="biz-contact-name" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
            Full Name <span className="text-brand-orange">*</span>
          </label>
          <input
            type="text"
            id="biz-contact-name"
            placeholder="Your full name"
            value={data.name || ''}
            onChange={(e) => onChange({ name: e.target.value })}
          />
        </div>

        {/* WhatsApp Number */}
        <div>
          <label htmlFor="biz-contact-phone" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
            WhatsApp Number <span className="text-brand-orange">*</span>
          </label>
          <div className="flex gap-2">
            <div className="flex items-center px-3 py-2.5 bg-brand-grey-light border border-gray-200 rounded-xl text-sm font-semibold text-brand-grey-mid shrink-0">
              🇮🇳 +91
            </div>
            <input
              type="tel"
              id="biz-contact-phone"
              placeholder="10-digit mobile number"
              value={data.phone || ''}
              maxLength={10}
              onChange={(e) => onChange({ phone: e.target.value.replace(/\D/g, '') })}
              className={`flex-1 ${!phoneOk && data.phone && data.phone.length > 0 ? '!border-red-400' : ''}`}
            />
          </div>
          {data.phone && data.phone.length > 0 && !phoneOk && (
            <p className="text-xs text-red-500 mt-1">Enter a valid 10-digit Indian mobile number</p>
          )}
        </div>

        {/* Work Email */}
        <div>
          <label htmlFor="biz-contact-email" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
            Work Email <span className="text-brand-grey-mid font-normal">(optional — for formal quote)</span>
          </label>
          <input
            type="email"
            id="biz-contact-email"
            placeholder="you@company.com"
            value={data.email || ''}
            onChange={(e) => onChange({ email: e.target.value })}
          />
        </div>

        {/* City */}
        <div>
          <label htmlFor="biz-contact-city" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
            Your City (confirm)
          </label>
          <input
            type="text"
            id="biz-contact-city"
            placeholder="Your city"
            value={data.city || data.movingFrom || ''}
            onChange={(e) => onChange({ city: e.target.value })}
          />
        </div>
      </div>

      {/* Submit */}
      <div className="pt-1 space-y-3">
        <button
          id="biz-submit-whatsapp"
          onClick={onSubmit}
          disabled={isSubmitting || !canSubmit}
          className="btn-primary btn-shimmer w-full text-base py-4 rounded-xl justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Opening WhatsApp...
            </>
          ) : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Request a Business Quote on WhatsApp
            </>
          )}
        </button>

        <p className="text-xs text-center text-brand-grey-mid flex items-center justify-center gap-1.5">
          <svg width="12" height="14" viewBox="0 0 12 14" fill="none" aria-hidden="true">
            <rect x="1" y="5" width="10" height="9" rx="2" stroke="#6B6B6B" strokeWidth="1.5" />
            <path d="M3.5 5V3.5a2.5 2.5 0 015 0V5" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          Your info is safe. We only use it to send your quote.
        </p>
      </div>

      <button id="biz-contact-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
