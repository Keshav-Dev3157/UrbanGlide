'use client'

import { useState } from 'react'

interface Step1Props {
  onSelect: (type: 'b2c' | 'b2b') => void
}

const options = [
  {
    id: 'b2c' as const,
    emoji: '🏠',
    title: 'Individual / Family',
    desc: 'Home shifting, car transport, storage & more',
  },
  {
    id: 'b2b' as const,
    emoji: '🏢',
    title: 'Business / Corporate',
    desc: 'Office moves, employee relocation, logistics',
  },
]

export default function Step1Type({ onSelect }: Step1Props) {
  const [selected, setSelected] = useState<'b2c' | 'b2b' | null>(null)

  const handleSelect = (type: 'b2c' | 'b2b') => {
    setSelected(type)
    setTimeout(() => onSelect(type), 180)
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Who&apos;s moving?</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Choose the option that fits you</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => (
          <button
            key={opt.id}
            id={`step1-${opt.id}`}
            onClick={() => handleSelect(opt.id)}
            className={`relative flex flex-col items-center text-center gap-2 p-4 rounded-2xl border transition-all duration-200 cursor-pointer
              ${selected === opt.id
                ? 'border-brand-orange bg-orange-50 shadow-md scale-[1.02]'
                : 'border-gray-200 bg-white hover:border-brand-orange/50 hover:bg-orange-50/30'
              }`}
            aria-pressed={selected === opt.id}
          >
            <span className="text-3xl">{opt.emoji}</span>
            <span className={`font-bold text-sm leading-tight font-heading ${selected === opt.id ? 'text-brand-orange' : 'text-brand-ink'}`}>
              {opt.title}
            </span>
            <span className="text-xs text-brand-grey-mid leading-snug">{opt.desc}</span>
            {selected === opt.id && (
              <span className="absolute top-2 right-2 w-5 h-5 bg-brand-orange rounded-full flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
