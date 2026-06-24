'use client'

import { useState } from 'react'

interface Step2B2CProps {
  selected: string[]
  onChange: (services: string[]) => void
  onNext: () => void
  onBack: () => void
}

const SERVICE_CATEGORIES = [
  {
    id: 'packers-movers',
    emoji: '📦',
    title: 'Packers & Movers',
    desc: 'Home, office, vehicle shifting',
    subOptions: [
      { id: 'household', label: '🏠 Household Shifting' },
      { id: 'car-bike', label: '🚗 Car / Bike Transport' },
      { id: 'warehouse', label: '📦 Warehousing & Storage' },
      { id: 'courier-domestic', label: '📬 Courier — Domestic' },
      { id: 'courier-international', label: '✈️ Courier — International' },
      { id: 'office-shop', label: '🏢 Office / Shop Relocation' },
    ],
  },
  {
    id: 'vehicle-transport',
    emoji: '🚚',
    title: 'Vehicle Transport',
    desc: 'Car, bike & fleet movement',
    subOptions: [
      { id: 'car-transport', label: '🚗 Car Transport' },
      { id: 'bike-transport', label: '🏍️ Bike / Two-Wheeler' },
      { id: 'luxury-vehicle', label: '🏎️ Luxury / High-value Vehicle' },
      { id: 'fleet', label: '🚌 Fleet / Multiple Vehicles' },
    ],
  },
  {
    id: 'storage-courier',
    emoji: '🗄️',
    title: 'Storage & Courier',
    desc: 'Short or long-term storage, deliveries',
    subOptions: [
      { id: 'short-storage', label: '📅 Short-term Storage (< 1 month)' },
      { id: 'long-storage', label: '🗓️ Long-term Storage (1 month+)' },
      { id: 'domestic-courier', label: '📬 Domestic Courier' },
      { id: 'international-courier', label: '✈️ International Courier' },
    ],
  },
]

export default function Step2B2C({ selected, onChange, onNext, onBack }: Step2B2CProps) {
  const [expanded, setExpanded] = useState<string | null>('packers-movers')

  const toggle = (id: string) => {
    setExpanded(expanded === id ? null : id)
  }

  const toggleSub = (subId: string) => {
    if (selected.includes(subId)) {
      onChange(selected.filter((s) => s !== subId))
    } else {
      onChange([...selected, subId])
    }
  }

  const isValid = selected.length > 0

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">What do you need?</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Select all that apply</p>
      </div>

      <div className="space-y-2.5">
        {SERVICE_CATEGORIES.map((cat) => {
          const isOpen = expanded === cat.id
          const selectedCount = cat.subOptions.filter((s) => selected.includes(s.id)).length

          return (
            <div
              key={cat.id}
              className={`rounded-xl border overflow-hidden transition-all duration-200 ${
                isOpen ? 'border-brand-orange' : 'border-gray-200'
              }`}
            >
              {/* Card Header */}
              <button
                id={`category-${cat.id}`}
                className="w-full flex items-center gap-3 p-3.5 text-left bg-white hover:bg-brand-grey-light/50 transition-colors"
                onClick={() => toggle(cat.id)}
                aria-expanded={isOpen}
              >
                <span className="text-2xl shrink-0">{cat.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-brand-ink font-heading">{cat.title}</span>
                    {selectedCount > 0 && (
                      <span className="text-xs bg-brand-orange text-white shadow-md rounded-full px-2 py-0.5 font-semibold">
                        {selectedCount}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-brand-grey-mid">{cat.desc}</span>
                </div>
                <svg
                  className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
                >
                  <path d="M4 6l4 4 4-4" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {/* Expanded Sub-options */}
              {isOpen && (
                <div className="px-3.5 pb-3.5 pt-1 bg-white border-t border-gray-200/60">
                  <div className="grid grid-cols-1 gap-1.5">
                    {cat.subOptions.map((sub) => {
                      const checked = selected.includes(sub.id)
                      return (
                        <label
                          key={sub.id}
                          htmlFor={`sub-${sub.id}`}
                          className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors ${
                            checked ? 'bg-orange-50' : 'hover:bg-brand-grey-light'
                          }`}
                        >
                          <input
                            type="checkbox"
                            id={`sub-${sub.id}`}
                            checked={checked}
                            onChange={() => toggleSub(sub.id)}
                            className="w-4 h-4 rounded shrink-0"
                            style={{ accentColor: '#E8450A' }}
                          />
                          <span className={`text-sm ${checked ? 'text-brand-orange font-semibold' : 'text-brand-ink'}`}>
                            {sub.label}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex gap-2 pt-1">
        <button id="step2b2c-back" onClick={onBack} className="btn-ghost flex-shrink-0">
          ← Back
        </button>
        <button
          id="step2b2c-next"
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
