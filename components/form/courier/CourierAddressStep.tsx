'use client'

import { QuoteFormData, CourierType } from '../whatsapp'

interface CourierAddressStepProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
  courierType: CourierType
}

export default function CourierAddressStep({
  data,
  onChange,
  onNext,
  onBack,
  courierType,
}: CourierAddressStepProps) {
  const isIntl = courierType === 'international'

  const canNext = isIntl
    ? !!data.movingFrom?.trim() && !!data.movingTo?.trim() && !!data.moveDate && !!data.fromPincode?.trim() && !!data.toPincode?.trim()
    : !!data.movingFrom?.trim() && !!data.movingTo?.trim() && !!data.moveDate

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">
          {isIntl ? '✈️ International Shipment Details' : '📦 Shipment Details'}
        </h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">
          {isIntl ? 'Enter origin and destination details' : 'Where is your parcel going?'}
        </p>
      </div>

      <div className="space-y-3">
        {/* Moving From */}
        <div>
          <label htmlFor="courier-from" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
            Moving From <span className="text-brand-orange">*</span>
          </label>
          <input
            type="text"
            id="courier-from"
            placeholder={isIntl ? 'City, Country (e.g. Mumbai, India)' : 'City or area'}
            value={data.movingFrom || ''}
            onChange={(e) => onChange({ movingFrom: e.target.value })}
          />
        </div>

        {/* From Pincode (International only) */}
        {isIntl && (
          <div>
            <label htmlFor="courier-from-pin" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
              Origin Postal Code <span className="text-brand-orange">*</span>
            </label>
            <input
              type="text"
              id="courier-from-pin"
              placeholder="e.g. 400001"
              value={data.fromPincode || ''}
              onChange={(e) => onChange({ fromPincode: e.target.value })}
            />
          </div>
        )}

        {/* Moving To */}
        <div>
          <label htmlFor="courier-to" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
            Moving To <span className="text-brand-orange">*</span>
          </label>
          <input
            type="text"
            id="courier-to"
            placeholder={isIntl ? 'City, Country (e.g. London, UK)' : 'City or area'}
            value={data.movingTo || ''}
            onChange={(e) => onChange({ movingTo: e.target.value })}
          />
        </div>

        {/* To Pincode (International only) */}
        {isIntl && (
          <div>
            <label htmlFor="courier-to-pin" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
              Destination Postal Code <span className="text-brand-orange">*</span>
            </label>
            <input
              type="text"
              id="courier-to-pin"
              placeholder="e.g. SW1A 1AA"
              value={data.toPincode || ''}
              onChange={(e) => onChange({ toPincode: e.target.value })}
            />
          </div>
        )}

        {/* Preferred Date */}
        <div>
          <label htmlFor="courier-date" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
            Preferred Pickup Date <span className="text-brand-orange">*</span>
          </label>
          <input
            type="date"
            id="courier-date"
            value={data.moveDate || ''}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => onChange({ moveDate: e.target.value })}
          />
        </div>
      </div>

      <button
        id="courier-addr-next"
        onClick={onNext}
        disabled={!canNext}
        className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue →
      </button>

      <button id="courier-addr-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
