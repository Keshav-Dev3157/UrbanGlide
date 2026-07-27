'use client'

import { useState } from 'react'
import { Category } from '../whatsapp'
import Icon, { IconName } from '@/components/Icon'

interface CategorySelectProps {
  onSelect: (category: Category) => void
  onBack: () => void
}

const options: { id: Category; icon: IconName; title: string; desc: string }[] = [
  {
    id: 'pm',
    icon: 'box' as IconName,
    title: 'Packers & Movers',
    desc: 'House shifting, office moves, car & bike transport',
  },
  {
    id: 'courier',
    icon: 'mail' as IconName,
    title: 'Courier',
    desc: 'Domestic & international parcel delivery',
  },
  {
    id: 'storage',
    icon: 'store' as IconName,
    title: 'Storage',
    desc: 'Safe short & long-term storage solutions',
  },
]

export default function CategorySelect({ onSelect, onBack }: CategorySelectProps) {
  const [selected, setSelected] = useState<Category | null>(null)

  const handleSelect = (id: Category) => {
    setSelected(id)
    setTimeout(() => onSelect(id), 180)
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">What do you need?</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Choose a service to get started</p>
      </div>

      <div className="space-y-3">
        {options.map((opt) => (
          <button
            key={opt.id}
            id={`cat-${opt.id}`}
            onClick={() => handleSelect(opt.id)}
            className={`relative w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 cursor-pointer text-left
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
            {opt.id === 'storage' && (
              <span className="absolute top-2 right-2 bg-gray-100 text-gray-500 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                Coming Soon
              </span>
            )}
          </button>
        ))}
      </div>

      <button id="cat-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
