'use client'

import { QuoteFormData } from './whatsapp'

interface Step4B2BProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
}

const SCALE_OPTIONS: Record<string, string[]> = {
  'office-relocation': ['Under 20 employees', '20–100 employees', '100–500 employees', '500+ employees'],
  'employee-relocation': ['1–5 / month', '5–20 / month', '20–50 / month', '50+ / month'],
  'supply-chain': ['1–10 trips/month', '10–50 trips/month', '50–200 trips/month', '200+ trips/month'],
  'warehousing': ['Under 500 sqft', '500–2,000 sqft', '2,000–10,000 sqft', '10,000+ sqft'],
  'courier': ['Under 20 shipments/mo', '20–100 shipments/mo', '100–500 shipments/mo', '500+ shipments/mo'],
  'logistics-contract': ['Small (under ₹2L/mo)', 'Medium (₹2–10L/mo)', 'Large (₹10L+/mo)', 'Need to discuss'],
}

const SCALE_LABELS: Record<string, string> = {
  'office-relocation': '🏢 Number of employees',
  'employee-relocation': '👥 Monthly relocation volume',
  'supply-chain': '🚚 Monthly trips / delivery volume',
  'warehousing': '📦 Storage area required',
  'courier': '📬 Monthly shipment frequency',
  'logistics-contract': '💼 Contract scale',
}

export default function Step4B2B({ data, onChange, onNext, onBack }: Step4B2BProps) {
  const service = data.service || ''
  const options = SCALE_OPTIONS[service] || SCALE_OPTIONS['office-relocation']
  const label = SCALE_LABELS[service] || 'Scale / Volume'

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Scale & volume</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Helps us size the right solution for you</p>
      </div>

      <div>
        <label className="block text-xs font-semibold text-brand-grey-mid mb-2">{label}</label>
        <div className="flex flex-col gap-2">
          {options.map((opt) => (
            <button
              key={opt}
              id={`scale-${opt.toLowerCase().replace(/\s|\/|\+|\(|\)/g, '-')}`}
              type="button"
              onClick={() => onChange({ scale: opt })}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold border transition-all ${
                data.scale === opt
                  ? 'border-brand-orange bg-orange-50 text-brand-orange'
                  : 'border-gray-200 text-brand-ink hover:border-brand-orange/40 bg-white'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button id="step4b2b-back" onClick={onBack} className="btn-ghost flex-shrink-0">← Back</button>
        <button
          id="step4b2b-next"
          onClick={onNext}
          disabled={!data.scale}
          className={`btn-primary flex-1 ${!data.scale ? 'opacity-50 cursor-not-allowed shadow-none' : ''}`}
        >
          Continue →
        </button>
      </div>
    </div>
  )
}
