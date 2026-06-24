'use client'

import { QuoteFormData } from './whatsapp'

interface Step4B2CProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
}

const HOME_SIZES = ['PG / Few items', '1 BHK', '2 BHK', '3 BHK', '4 BHK+', 'Villa']
const VEHICLE_TYPES = ['Hatchback', 'Sedan', 'SUV / MUV', 'Bike / Scooter', 'Multiple vehicles']
const COURIER_WEIGHTS = ['Under 5 kg', '5–20 kg', '20–50 kg', '50 kg+']
const STORAGE_DURATIONS = ['Under 1 month', '1–3 months', '3–6 months', '6 months+']

function PillGroup({
  options,
  selected,
  onSelect,
  prefix,
}: {
  options: string[]
  selected: string
  onSelect: (v: string) => void
  prefix: string
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          id={`${prefix}-${opt.toLowerCase().replace(/\s|\/|\+/g, '-')}`}
          type="button"
          onClick={() => onSelect(opt)}
          className={`px-3.5 py-2 rounded-lg text-sm font-semibold border transition-all ${
            selected === opt
              ? 'border-brand-orange bg-brand-orange text-white shadow-md'
              : 'border-gray-200 text-brand-ink hover:border-brand-orange/50'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

export default function Step4B2C({ data, onChange, onNext, onBack }: Step4B2CProps) {
  const services = data.services || []

  const needsHousehold = services.some((s) => ['household'].includes(s))
  const needsVehicle = services.some((s) => ['car-bike', 'car-transport', 'bike-transport', 'luxury-vehicle', 'fleet'].includes(s))
  const needsCourier = services.some((s) => ['courier-domestic', 'courier-international', 'domestic-courier', 'international-courier'].includes(s))
  const needsStorage = services.some((s) => ['warehouse', 'short-storage', 'long-storage'].includes(s))

  // If none match, show home size as default
  const showDefault = !needsHousehold && !needsVehicle && !needsCourier && !needsStorage

  const isValid = !!data.volume

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">How much are you moving?</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Helps us give you an accurate quote</p>
      </div>

      <div className="space-y-4">
        {(needsHousehold || showDefault) && (
          <div>
            <label className="block text-xs font-semibold text-brand-grey-mid mb-2">🏠 Home Size</label>
            <PillGroup options={HOME_SIZES} selected={data.volume || ''} onSelect={(v) => onChange({ volume: v })} prefix="home" />
          </div>
        )}
        {needsVehicle && (
          <div>
            <label className="block text-xs font-semibold text-brand-grey-mid mb-2">🚗 Vehicle Type</label>
            <PillGroup options={VEHICLE_TYPES} selected={data.volume || ''} onSelect={(v) => onChange({ volume: v })} prefix="vehicle" />
          </div>
        )}
        {needsCourier && (
          <div>
            <label className="block text-xs font-semibold text-brand-grey-mid mb-2">📦 Shipment Weight</label>
            <PillGroup options={COURIER_WEIGHTS} selected={data.volume || ''} onSelect={(v) => onChange({ volume: v })} prefix="courier" />
          </div>
        )}
        {needsStorage && (
          <div>
            <label className="block text-xs font-semibold text-brand-grey-mid mb-2">🗄️ Storage Duration</label>
            <PillGroup options={STORAGE_DURATIONS} selected={data.volume || ''} onSelect={(v) => onChange({ volume: v })} prefix="storage" />
          </div>
        )}
      </div>

      <div className="flex gap-2 pt-1">
        <button id="step4b2c-back" onClick={onBack} className="btn-ghost flex-shrink-0">← Back</button>
        <button
          id="step4b2c-next"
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
