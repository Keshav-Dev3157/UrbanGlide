'use client'

import { useState } from 'react'

export type BusinessService = 'office-shifting' | 'corporate-courier'

interface BusinessServiceSelectProps {
  onSelect: (service: BusinessService) => void
  onBack: () => void
}

const options: { id: BusinessService; emoji: string; title: string; desc: string }[] = [
  {
    id: 'office-shifting',
    emoji: '🏢',
    title: 'Office Shifting',
    desc: 'Relocate your workspace — intercity or across cities',
  },
  {
    id: 'corporate-courier',
    emoji: '📦',
    title: 'Corporate Courier',
    desc: 'Bulk parcels, documents & business shipments',
  },
]

export default function BusinessServiceSelect({ onSelect, onBack }: BusinessServiceSelectProps) {
  const [selected, setSelected] = useState<BusinessService | null>(null)

  const handleSelect = (id: BusinessService) => {
    setSelected(id)
    setTimeout(() => onSelect(id), 180)
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">What does your business need?</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Select a corporate service</p>
      </div>

      <div className="space-y-3">
        {options.map((opt) => (
          <button
            key={opt.id}
            id={`biz-svc-${opt.id}`}
            onClick={() => handleSelect(opt.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 cursor-pointer text-left
              ${selected === opt.id
                ? 'border-brand-orange bg-orange-50 shadow-md scale-[1.01]'
                : 'border-gray-200 bg-white hover:border-brand-orange/50 hover:bg-orange-50/30'
              }`}
            aria-pressed={selected === opt.id}
          >
            <span className="text-3xl shrink-0">{opt.emoji}</span>
            <div className="flex-1 min-w-0">
              <span className={`font-bold text-sm font-heading block ${selected === opt.id ? 'text-brand-orange' : 'text-brand-ink'}`}>
                {opt.title}
              </span>
              <span className="text-xs text-brand-grey-mid leading-snug">{opt.desc}</span>
            </div>
            {selected === opt.id && (
              <span className="shrink-0 w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </button>
        ))}
      </div>

      <button id="biz-svc-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
