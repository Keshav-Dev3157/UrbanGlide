'use client'

import { useState } from 'react'
import { PMType } from '../whatsapp'
import Icon, { IconName } from '@/components/Icon'

interface PMSubSelectProps {
  onSelect: (pmType: PMType) => void
  onBack: () => void
}

const options: { id: PMType; icon: IconName; title: string; desc: string }[] = [
  {
    id: 'house',
    icon: 'home' as IconName,
    title: 'House Shifting',
    desc: 'Residential moves — apartments, flats & more',
  },
  {
    id: 'office',
    icon: 'building' as IconName,
    title: 'Office Shifting',
    desc: 'Commercial moves — offices, shops & workspaces',
  },
  {
    id: 'vehicle',
    icon: 'car' as IconName,
    title: 'Car / Bike Transport',
    desc: 'Safe two-wheeler & four-wheeler relocation',
  },
]

export default function PMSubSelect({ onSelect, onBack }: PMSubSelectProps) {
  const [selected, setSelected] = useState<PMType | null>(null)

  const handleSelect = (id: PMType) => {
    setSelected(id)
    setTimeout(() => onSelect(id), 180)
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">What are you moving?</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Select the type of shifting</p>
      </div>

      <div className="space-y-3">
        {options.map((opt) => (
          <button
            key={opt.id}
            id={`pm-${opt.id}`}
            onClick={() => handleSelect(opt.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 cursor-pointer text-left
              ${selected === opt.id
                ? 'border-brand-orange bg-orange-50 shadow-md scale-[1.01]'
                : 'border-gray-200 bg-white hover:border-brand-orange/50 hover:bg-orange-50/30'
              }`}
            aria-pressed={selected === opt.id}
          >
            <span className="shrink-0"><Icon name={opt.icon} className="w-7 h-7 text-brand-orange" /></span>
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

      <button id="pm-sub-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
