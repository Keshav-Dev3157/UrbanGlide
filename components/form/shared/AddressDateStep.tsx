'use client'

import { QuoteFormData } from '../whatsapp'

interface AddressDateStepProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
  title: string
  subtitle?: string
  fromLabel?: string
  toLabel?: string
  showFloorLift?: boolean   // default true — set false for vehicle transport
}

export default function AddressDateStep({
  data,
  onChange,
  onNext,
  onBack,
  title,
  subtitle,
  fromLabel = 'Pickup Address',
  toLabel = 'Drop Address',
  showFloorLift = true,
}: AddressDateStepProps) {
  const canNext =
    !!data.movingFrom?.trim() &&
    !!data.movingTo?.trim() &&
    !!data.moveDate

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">{title}</h3>
        {subtitle && <p className="text-sm text-brand-grey-mid mt-0.5">{subtitle}</p>}
      </div>

      <div className="space-y-3">
        {/* From */}
        <div>
          <label htmlFor="addr-from" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
            {fromLabel} <span className="text-brand-orange">*</span>
          </label>
          <input
            type="text"
            id="addr-from"
            placeholder="Street, area, city"
            value={data.movingFrom || ''}
            onChange={(e) => onChange({ movingFrom: e.target.value })}
          />
        </div>

        {/* To */}
        <div>
          <label htmlFor="addr-to" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
            {toLabel} <span className="text-brand-orange">*</span>
          </label>
          <input
            type="text"
            id="addr-to"
            placeholder="Street, area, city"
            value={data.movingTo || ''}
            onChange={(e) => onChange({ movingTo: e.target.value })}
          />
        </div>

        {/* Move Date */}
        <div>
          <label htmlFor="move-date" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
            Preferred Move Date <span className="text-brand-orange">*</span>
          </label>
          <input
            type="date"
            id="move-date"
            value={data.moveDate || ''}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => onChange({ moveDate: e.target.value })}
          />
        </div>

        {/* Floor + Lift — only shown for house/office shifting, NOT for vehicles */}
        {showFloorLift && (
          <>
            <div>
              <label htmlFor="floor-pickup" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
                Floor at Pickup
              </label>
              <select
                id="floor-pickup"
                value={data.floor || ''}
                onChange={(e) => onChange({ floor: e.target.value })}
                className="w-full"
              >
                <option value="">Select floor</option>
                <option value="Ground Floor">Ground Floor</option>
                <option value="1st Floor">1st Floor</option>
                <option value="2nd Floor">2nd Floor</option>
                <option value="3rd Floor">3rd Floor</option>
                <option value="4th Floor">4th Floor</option>
                <option value="5th Floor">5th Floor</option>
                <option value="6th Floor or above">6th Floor or above</option>
              </select>
            </div>

            <div>
              <p className="text-xs font-semibold text-brand-grey-mid mb-2">Lift Available at Pickup?</p>
              <div className="flex gap-3">
                {['Yes', 'No'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    id={`lift-${opt.toLowerCase()}`}
                    onClick={() => onChange({ liftAvailable: opt })}
                    className={`flex-1 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-200
                      ${data.liftAvailable === opt
                        ? 'border-brand-orange bg-orange-50 text-brand-orange'
                        : 'border-gray-200 bg-white text-brand-grey-mid hover:border-brand-orange/50'
                      }`}
                  >
                    {opt === 'Yes' ? '✅ Yes' : '❌ No'}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <button
        id="addr-next"
        onClick={onNext}
        disabled={!canNext}
        className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue →
      </button>

      <button id="addr-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
