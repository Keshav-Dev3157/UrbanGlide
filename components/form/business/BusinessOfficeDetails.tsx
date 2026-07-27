'use client'

import { QuoteFormData } from '../whatsapp'
import ItemListBuilder from '../shared/ItemListBuilder'
import Icon, { IconName } from '@/components/Icon'

interface BusinessOfficeDetailsProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
}

const sizeOptions: { id: string; label: string; sub: string; icon: IconName }[] = [
  { id: 'small', label: 'Small', sub: '< 500 sq ft', icon: 'building' },
  { id: 'medium', label: 'Medium', sub: '500–1,500 sq ft', icon: 'building' },
  { id: 'large', label: 'Large', sub: '1,500–3,000 sq ft', icon: 'building' },
  { id: 'xlarge', label: 'Very Large', sub: '3,000+ sq ft', icon: 'building' },
]

export default function BusinessOfficeDetails({ data, onChange, onNext, onBack }: BusinessOfficeDetailsProps) {
  const canNext = !!data.companyName?.trim() && !!data.officeSize

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">🏢 Office Details</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Tell us about your office and key items</p>
      </div>

      {/* Company Name */}
      <div>
        <label htmlFor="biz-company" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
          Company Name <span className="text-brand-orange">*</span>
        </label>
        <input
          type="text"
          id="biz-company"
          placeholder="Your company name"
          value={data.companyName || ''}
          onChange={(e) => onChange({ companyName: e.target.value })}
        />
      </div>

      {/* Role */}
      <div>
        <label htmlFor="biz-role" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
          Your Role / Designation
        </label>
        <input
          type="text"
          id="biz-role"
          placeholder="e.g. HR Manager, Admin, Director"
          value={data.role || ''}
          onChange={(e) => onChange({ role: e.target.value })}
        />
      </div>

      {/* Office Size */}
      <div>
        <p className="text-xs font-semibold text-brand-grey-mid mb-2">
          Office Size <span className="text-brand-orange">*</span>
        </p>
        <div className="grid grid-cols-2 gap-2">
          {sizeOptions.map((opt) => (
            <button
              key={opt.id}
              id={`biz-officesize-${opt.id}`}
              type="button"
              onClick={() => onChange({ officeSize: `${opt.label} (${opt.sub})` })}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl border text-xs font-semibold transition-all duration-200
                ${data.officeSize?.startsWith(opt.label)
                  ? 'border-brand-orange bg-orange-50 text-brand-orange shadow-sm'
                  : 'border-gray-200 bg-white text-brand-ink hover:border-brand-orange/50'
                }`}
            >
              <span className="text-2xl">{opt.icon}</span>
              <span className="font-bold">{opt.label}</span>
              <span className={`font-normal text-[10px] ${data.officeSize?.startsWith(opt.label) ? 'text-brand-orange/70' : 'text-brand-grey-mid'}`}>
                {opt.sub}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Items */}
      <div>
        <p className="text-xs font-semibold text-brand-grey-mid mb-2">List of Key Items to Move</p>
        <ItemListBuilder
          items={data.items || []}
          onChange={(items) => onChange({ items })}
          placeholder="e.g. Desks, Server Rack, Projector, Furniture…"
        />
      </div>

      <button
        id="biz-office-next"
        onClick={onNext}
        disabled={!canNext}
        className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue →
      </button>

      <button id="biz-office-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
