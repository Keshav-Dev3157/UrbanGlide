'use client'

import { useState } from 'react'
import { CityType } from '../whatsapp'

interface CityTypeSelectProps {
  pmType: 'house' | 'office'
  onSelect: (cityType: CityType) => void
  onBack: () => void
}

const options: { id: CityType; emoji: string; title: string; desc: string }[] = [
  {
    id: 'intercity',
    emoji: '🏙️',
    title: 'Intercity',
    desc: 'Moving within the same city or nearby areas',
  },
  {
    id: 'outside',
    emoji: '🗺️',
    title: 'Outside City',
    desc: 'Long-distance move to a different city or state',
  },
]

export default function CityTypeSelect({ pmType, onSelect, onBack }: CityTypeSelectProps) {
  const [selected, setSelected] = useState<CityType | null>(null)

  const handleSelect = (id: CityType) => {
    setSelected(id)
    setTimeout(() => onSelect(id), 180)
  }

  const label = pmType === 'house' ? 'house shifting' : 'office shifting'

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">How far are you moving?</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">For your {label}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => (
          <button
            key={opt.id}
            id={`citytype-${opt.id}`}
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

      <button id="citytype-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
