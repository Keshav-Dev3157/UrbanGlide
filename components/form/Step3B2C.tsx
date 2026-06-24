'use client'

import { QuoteFormData } from './whatsapp'

interface Step3B2CProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
}

const FLOORS = ['Ground', '1–3', '4–7', '8+']
const LIFT_OPTIONS = ['Yes', 'No', 'Not sure']
const FROM_CITIES = ['Pune', 'Mumbai', 'Jalgaon', 'Other']

export default function Step3B2C({ data, onChange, onNext, onBack }: Step3B2CProps) {
  const isValid =
    !!data.movingFrom && !!data.movingTo && !!data.moveDate && !!data.floor && !!data.liftAvailable

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Move details</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Tell us the basics</p>
      </div>

      <div className="space-y-3">
        {/* From / To */}
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="moving-from" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">Moving From</label>
            <select
              id="moving-from"
              value={data.movingFrom || ''}
              onChange={(e) => onChange({ movingFrom: e.target.value })}
            >
              <option value="">Select city</option>
              {FROM_CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="moving-to" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">Moving To</label>
            <input
              type="text"
              id="moving-to"
              placeholder="Destination city"
              value={data.movingTo || ''}
              onChange={(e) => onChange({ movingTo: e.target.value })}
            />
          </div>
        </div>

        {/* Date */}
        <div>
          <label htmlFor="move-date" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">Preferred Move Date</label>
          <input
            type="date"
            id="move-date"
            value={data.moveDate || ''}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => onChange({ moveDate: e.target.value })}
          />
        </div>

        {/* Floor */}
        <div>
          <label className="block text-xs font-semibold text-brand-grey-mid mb-1.5">Floor at pickup</label>
          <div className="flex gap-2 flex-wrap">
            {FLOORS.map((f) => (
              <button
                key={f}
                id={`floor-${f}`}
                type="button"
                onClick={() => onChange({ floor: f })}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-all ${
                  data.floor === f
                    ? 'border-brand-orange bg-brand-orange text-white shadow-md'
                    : 'border-gray-200 text-brand-ink hover:border-brand-orange/50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Lift */}
        <div>
          <label className="block text-xs font-semibold text-brand-grey-mid mb-1.5">Lift available?</label>
          <div className="flex gap-2">
            {LIFT_OPTIONS.map((l) => (
              <button
                key={l}
                id={`lift-${l.toLowerCase().replace(' ', '-')}`}
                type="button"
                onClick={() => onChange({ liftAvailable: l })}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold border transition-all ${
                  data.liftAvailable === l
                    ? 'border-brand-orange bg-brand-orange text-white shadow-md'
                    : 'border-gray-200 text-brand-ink hover:border-brand-orange/50'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button id="step3b2c-back" onClick={onBack} className="btn-ghost flex-shrink-0">← Back</button>
        <button
          id="step3b2c-next"
          onClick={onNext}
          disabled={!isValid}
          className={`btn-primary flex-1 ${!isValid ? 'opacity-50 cursor-not-allowed shadow-none' : ''}`}
        >
          Continue →
        </button>
      </div>
    </div>
  )
}
