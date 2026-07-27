'use client'

import { QuoteFormData } from '../whatsapp'
import ItemListBuilder from '../shared/ItemListBuilder'
import Icon, { IconName } from '@/components/Icon'

interface HouseSizeStepProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
}

const sizeOptions: { id: string; label: string; icon: IconName }[] = [
  { id: '1bhk', label: '1 BHK', icon: 'home' },
  { id: '2bhk', label: '2 BHK', icon: 'home' },
  { id: '3bhk', label: '3 BHK', icon: 'home' },
  { id: '4bhk', label: '4 BHK', icon: 'home' },
  { id: '4bhk+', label: '4+ BHK', icon: 'home' },
  { id: 'studio', label: 'Studio', icon: 'home' },
]

export default function HouseSizeStep({ data, onChange, onNext, onBack }: HouseSizeStepProps) {
  const canNext = !!data.homeSize

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Your Home Size</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Select your home type and list key items to move</p>
      </div>

      {/* Size selection */}
      <div>
        <p className="text-xs font-semibold text-brand-grey-mid mb-2">Home Size <span className="text-brand-orange">*</span></p>
        <div className="grid grid-cols-3 gap-2">
          {sizeOptions.map((opt) => (
            <button
              key={opt.id}
              id={`homesize-${opt.id}`}
              type="button"
              onClick={() => onChange({ homeSize: opt.label })}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl border text-xs font-semibold transition-all duration-200
                ${data.homeSize === opt.label
                  ? 'border-brand-orange bg-orange-50 text-brand-orange shadow-sm'
                  : 'border-gray-200 bg-white text-brand-ink hover:border-brand-orange/50'
                }`}
            >
              <span className="text-xl"><Icon name={opt.icon} className="w-5 h-5 text-brand-orange" /></span>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Items */}
      <div>
        <p className="text-xs font-semibold text-brand-grey-mid mb-2">List of Items to Move</p>
        <ItemListBuilder
          items={data.items || []}
          onChange={(items) => onChange({ items })}
          placeholder="e.g. Sofa, Washing Machine, TV…"
        />
      </div>

      <button
        id="housesize-next"
        onClick={onNext}
        disabled={!canNext}
        className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue →
      </button>

      <button id="housesize-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
