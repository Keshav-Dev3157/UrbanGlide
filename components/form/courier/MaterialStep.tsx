'use client'

import { QuoteFormData, CourierType } from '../whatsapp'
import Icon, { IconName } from '@/components/Icon'

interface MaterialStepProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
  courierType: CourierType
}

const domesticMaterials: { id: string; label: string; icon: IconName }[] = [
  { id: 'food', label: 'Food', icon: 'box' },
  { id: 'cosmetics', label: 'Cosmetics', icon: 'box' },
  { id: 'electronics', label: 'Electronics', icon: 'box' },
  { id: 'medicine', label: 'Medicine', icon: 'shield' },
  { id: 'other', label: 'Other', icon: 'box' },
]

const internationalMaterials: { id: string; label: string; icon: IconName }[] = [
  { id: 'clothes', label: 'Clothes', icon: 'box' },
  { id: 'personal-docs', label: 'Personal Documents', icon: 'clipboard' },
  { id: 'books', label: 'Books', icon: 'clipboard' },
  { id: 'cosmetics', label: 'Cosmetics', icon: 'box' },
  { id: 'electronics', label: 'Electronics (no loose lithium)', icon: 'box' },
  { id: 'medicine', label: 'Medicine (with approval)', icon: 'shield' },
  { id: 'other', label: 'Other', icon: 'box' },
]

export default function MaterialStep({ data, onChange, onNext, onBack, courierType }: MaterialStepProps) {
  const materials = courierType === 'domestic' ? domesticMaterials : internationalMaterials
  const isOther = data.materialType === 'other'
  const canNext = !!data.materialType && (data.materialType !== 'other' || !!data.materialCustom?.trim())

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Material Type</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">What are you shipping?</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {materials.map((mat) => (
          <button
            key={mat.id}
            id={`material-${mat.id}`}
            type="button"
            onClick={() => onChange({ materialType: mat.id, materialCustom: mat.id !== 'other' ? '' : data.materialCustom })}
            className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold transition-all duration-200 text-left
              ${data.materialType === mat.id
                ? 'border-brand-orange bg-orange-50 text-brand-orange shadow-sm'
                : 'border-gray-200 bg-white text-brand-ink hover:border-brand-orange/50'
              }`}
          >
            <span className="text-xl shrink-0"><Icon name={mat.icon} className="w-5 h-5 text-brand-orange" /></span>
            <span className="leading-tight">{mat.label}</span>
          </button>
        ))}
      </div>

      {/* Custom field for "Other" */}
      {isOther && (
        <div>
          <label htmlFor="material-custom" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">
            Please describe your material <span className="text-brand-orange">*</span>
          </label>
          <input
            type="text"
            id="material-custom"
            placeholder="Describe what you're shipping…"
            value={data.materialCustom || ''}
            onChange={(e) => onChange({ materialCustom: e.target.value })}
          />
        </div>
      )}

      {courierType === 'international' && data.materialType === 'electronics' && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700">
          Note: Electronics with <strong>loose lithium batteries</strong> cannot be shipped internationally.
        </div>
      )}

      {courierType === 'international' && data.materialType === 'medicine' && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-700">
          Medicine requires valid medical prescription or approval documents for international shipment.
        </div>
      )}

      <button
        id="material-next"
        onClick={onNext}
        disabled={!canNext}
        className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue →
      </button>

      <button id="material-back" onClick={onBack} className="btn-ghost w-full justify-center">
        ← Back
      </button>
    </div>
  )
}
