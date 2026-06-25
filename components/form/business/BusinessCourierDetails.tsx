'use client'

import { QuoteFormData } from '../whatsapp'

interface BusinessCourierDetailsProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
}

export default function BusinessCourierDetails({ data, onChange, onNext, onBack }: BusinessCourierDetailsProps) {
  const canNext = !!data.companyName?.trim()

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">📦 Company Details</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Tell us about your business</p>
      </div>

      {/* Company Name */}
      <div>
        <label htmlFor="biz-co-name" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
          Company Name <span className="text-brand-orange">*</span>
        </label>
        <input
          type="text"
          id="biz-co-name"
          placeholder="Your company name"
          value={data.companyName || ''}
          onChange={(e) => onChange({ companyName: e.target.value })}
        />
      </div>

      {/* Role */}
      <div>
        <label htmlFor="biz-co-role" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
          Your Role / Designation
        </label>
        <input
          type="text"
          id="biz-co-role"
          placeholder="e.g. HR Manager, Admin, Director"
          value={data.role || ''}
          onChange={(e) => onChange({ role: e.target.value })}
        />
      </div>

      <button
        id="biz-courier-details-next"
        onClick={onNext}
        disabled={!canNext}
        className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue →
      </button>

      <button id="biz-courier-details-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
