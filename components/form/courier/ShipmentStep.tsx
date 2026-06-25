'use client'

import { QuoteFormData } from '../whatsapp'

interface ShipmentStepProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
}

const weightOptions = [
  '0.5 kg', '1 kg', '2 kg', '5 kg',
  '10 kg', '15 kg', '20 kg', '20 kg+',
]

export default function ShipmentStep({ data, onChange, onNext, onBack }: ShipmentStepProps) {
  const isCustom = !!data.weight && !weightOptions.includes(data.weight)
  const canNext = !!data.weight?.trim()

  const handlePreset = (w: string) => {
    onChange({ weight: w })
  }

  const handleCustom = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    onChange({ weight: val ? `${val} kg (custom)` : '' })
  }

  const customVal = isCustom ? data.weight?.replace(' kg (custom)', '') || '' : ''

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Shipment Weight</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Select or enter the accurate weight of your parcel</p>
      </div>

      {/* Preset weight options */}
      <div>
        <p className="text-xs font-semibold text-brand-grey-mid mb-2">
          Select Weight <span className="text-brand-orange">*</span>
        </p>
        <div className="grid grid-cols-4 gap-2">
          {weightOptions.map((w) => (
            <button
              key={w}
              id={`weight-${w.replace(/\s/g, '')}`}
              type="button"
              onClick={() => handlePreset(w)}
              className={`py-2.5 rounded-xl border text-xs font-semibold transition-all duration-200
                ${data.weight === w
                  ? 'border-brand-orange bg-orange-50 text-brand-orange shadow-sm'
                  : 'border-gray-200 bg-white text-brand-ink hover:border-brand-orange/50'
                }`}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      {/* Custom weight */}
      <div>
        <label htmlFor="weight-custom" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
          Or enter custom weight (kg)
        </label>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            id="weight-custom"
            min="0.1"
            step="0.1"
            placeholder="e.g. 7.5"
            value={customVal}
            onChange={handleCustom}
            className="flex-1"
          />
          <span className="text-sm font-semibold text-brand-grey-mid shrink-0">kg</span>
        </div>
      </div>

      {data.weight && (
        <div className="bg-orange-50 border border-brand-orange/30 rounded-xl p-3 text-sm font-semibold text-brand-orange text-center">
          ⚖️ Selected: {data.weight}
        </div>
      )}

      <button
        id="shipment-next"
        onClick={onNext}
        disabled={!canNext}
        className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue →
      </button>

      <button id="shipment-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
