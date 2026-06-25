'use client'

import { QuoteFormData } from '../whatsapp'

interface VehicleStepProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
}

export default function VehicleStep({ data, onChange, onNext, onBack }: VehicleStepProps) {
  const canNext = !!data.vehicleName?.trim() && !!data.vehicleInsurance

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Vehicle Details</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Tell us about your vehicle</p>
      </div>

      {/* Vehicle Name */}
      <div>
        <label htmlFor="vehicle-name" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
          Vehicle Name / Model <span className="text-brand-orange">*</span>
        </label>
        <input
          type="text"
          id="vehicle-name"
          placeholder="e.g. Honda Activa, Maruti Swift, Royal Enfield…"
          value={data.vehicleName || ''}
          onChange={(e) => onChange({ vehicleName: e.target.value })}
        />
      </div>

      {/* Insurance */}
      <div>
        <p className="text-xs font-semibold text-brand-grey-mid mb-2">
          Do you have vehicle insurance? <span className="text-brand-orange">*</span>
        </p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: 'Yes', emoji: '✅', label: 'Yes, I have insurance' },
            { value: 'No', emoji: '❌', label: 'No insurance' },
          ].map((opt) => (
            <button
              key={opt.value}
              id={`vehicle-insurance-${opt.value.toLowerCase()}`}
              type="button"
              onClick={() => onChange({ vehicleInsurance: opt.value })}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border text-sm font-semibold transition-all duration-200
                ${data.vehicleInsurance === opt.value
                  ? 'border-brand-orange bg-orange-50 text-brand-orange shadow-sm'
                  : 'border-gray-200 bg-white text-brand-grey-mid hover:border-brand-orange/50'
                }`}
            >
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-center leading-tight text-xs">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        id="vehicle-next"
        onClick={onNext}
        disabled={!canNext}
        className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue →
      </button>

      <button id="vehicle-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
