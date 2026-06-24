'use client'

import { QuoteFormData } from './whatsapp'

interface Step5B2CProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
}

const REQUIREMENTS = [
  { id: 'packing-service', emoji: '📦', label: 'Need packing material & service' },
  { id: 'fragile-items', emoji: '🏺', label: 'Fragile / high-value items (art, antiques, piano)' },
  { id: 'insurance', emoji: '🛡️', label: 'Insurance cover needed' },
  { id: 'unpacking', emoji: '🔧', label: 'Help at destination (unpacking / assembly)' },
  { id: 'weekend-move', emoji: '📅', label: 'Weekend or holiday move' },
]

export default function Step5B2C({ data, onChange, onNext, onBack }: Step5B2CProps) {
  const selected = data.specialRequirements || []

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange({ specialRequirements: selected.filter((r) => r !== id) })
    } else {
      onChange({ specialRequirements: [...selected, id] })
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Any special requirements?</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Optional — select all that apply</p>
      </div>

      <div className="space-y-2">
        {REQUIREMENTS.map((req) => {
          const isChecked = selected.includes(req.id)
          return (
            <label
              key={req.id}
              htmlFor={`req-${req.id}`}
              className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                isChecked
                  ? 'border-brand-orange bg-orange-50'
                  : 'border-gray-200 bg-white hover:border-brand-orange/40'
              }`}
            >
              <input
                type="checkbox"
                id={`req-${req.id}`}
                checked={isChecked}
                onChange={() => toggle(req.id)}
                className="w-4 h-4 shrink-0"
                style={{ accentColor: '#E8450A' }}
              />
              <span className="text-lg shrink-0">{req.emoji}</span>
              <span className={`text-sm font-medium ${isChecked ? 'text-brand-orange' : 'text-brand-ink'}`}>
                {req.label}
              </span>
            </label>
          )
        })}
      </div>

      <div className="flex gap-2 pt-1">
        <button id="step5b2c-back" onClick={onBack} className="btn-ghost flex-shrink-0">← Back</button>
        <button id="step5b2c-next" onClick={onNext} className="btn-primary flex-1">
          Continue →
        </button>
      </div>
    </div>
  )
}
