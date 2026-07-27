'use client'

import { QuoteFormData, CityType } from '../whatsapp'
import Icon, { IconName } from '@/components/Icon'

interface OfficeSpecialReqProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
  cityType: CityType
}

export default function OfficeSpecialReq({ data, onChange, onNext, onBack, cityType }: OfficeSpecialReqProps) {
  const requirements: { id: string; label: string; icon: IconName; desc: string }[] = [
    { id: '3-layer-packing', label: '3 Layer Packing', icon: 'box', desc: 'Triple-layer protection for fragile equipment' },
    { id: 'dismantle-assemble', label: 'Dismantle & Assemble', icon: 'box', desc: 'We dismantle and reassemble furniture & workstations' },
    { id: 'ac-tv-install', label: 'AC / TV Installation', icon: 'box', desc: 'Uninstall at source and install at destination' },
    ...(cityType === 'outside'
      ? [{ id: 'insurance', label: 'Insurance Needed', icon: 'shield' as IconName, desc: 'Coverage for office equipment during transit' }]
      : []
    ),
  ]

  const selected = data.specialRequirements || []

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange({ specialRequirements: selected.filter((s) => s !== id) })
    } else {
      onChange({ specialRequirements: [...selected, id] })
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Special Requirements</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Select any add-ons for your office move (optional)</p>
      </div>

      <div className="space-y-2">
        {requirements.map((req) => {
          const isSelected = selected.includes(req.id)
          return (
            <button
              key={req.id}
              id={`req-${req.id}`}
              type="button"
              onClick={() => toggle(req.id)}
              className={`w-full flex items-start gap-3 p-4 rounded-xl border transition-all duration-200 text-left
                ${isSelected
                  ? 'border-brand-orange bg-orange-50 shadow-sm'
                  : 'border-gray-200 bg-white hover:border-brand-orange/40'
                }`}
            >
              <span className="text-2xl shrink-0 mt-0.5"><Icon name={req.icon} className="w-6 h-6 text-brand-orange" /></span>
              <div className="flex-1 min-w-0">
                <span className={`font-bold text-sm block ${isSelected ? 'text-brand-orange' : 'text-brand-ink'}`}>
                  {req.label}
                </span>
                <span className="text-xs text-brand-grey-mid">{req.desc}</span>
              </div>
              <div className={`shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all
                ${isSelected ? 'border-brand-orange bg-brand-orange' : 'border-gray-300'}`}>
                {isSelected && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                    <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            </button>
          )
        })}
      </div>

      <button
        id="officereq-next"
        onClick={onNext}
        className="btn-primary w-full justify-center"
      >
        Continue →
      </button>

      <button id="officereq-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
