'use client'

import { useState } from 'react'
import { CourierType } from '../whatsapp'

interface CourierTypeSelectProps {
  onSelect: (courierType: CourierType) => void
  onBack: () => void
}

const options: { id: CourierType; emoji: string; title: string; desc: string }[] = [
  {
    id: 'domestic',
    emoji: '🏠',
    title: 'Domestic',
    desc: 'Shipping within India',
  },
  {
    id: 'international',
    emoji: '✈️',
    title: 'International',
    desc: 'Shipping to any country worldwide',
  },
]

export default function CourierTypeSelect({ onSelect, onBack }: CourierTypeSelectProps) {
  const [selected, setSelected] = useState<CourierType | null>(null)

  const handleSelect = (id: CourierType) => {
    setSelected(id)
    setTimeout(() => onSelect(id), 180)
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Where is your shipment going?</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Choose your courier type</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => (
          <button
            key={opt.id}
            id={`courier-${opt.id}`}
            onClick={() => handleSelect(opt.id)}
            className={`flex flex-col items-center text-center gap-2 p-4 rounded-2xl border transition-all duration-200 cursor-pointer
              ${selected === opt.id
                ? 'border-brand-orange bg-orange-50 shadow-md scale-[1.02]'
                : 'border-gray-200 bg-white hover:border-brand-orange/50 hover:bg-orange-50/30'
              }`}
            aria-pressed={selected === opt.id}
          >
            <span className="text-3xl">{opt.emoji}</span>
            <span className={`font-bold text-sm font-heading ${selected === opt.id ? 'text-brand-orange' : 'text-brand-ink'}`}>
              {opt.title}
            </span>
            <span className="text-xs text-brand-grey-mid leading-snug">{opt.desc}</span>
          </button>
        ))}
      </div>

      <button id="couriertype-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
