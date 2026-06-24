'use client'

import { QuoteFormData } from './whatsapp'

interface Step5B2BProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
}

const URGENCY_OPTIONS = ['Within 1 week', '1–4 weeks', '1–3 months', 'Planning ahead']
const PROVIDER_OPTIONS = ['Yes', 'No (first time outsourcing)', 'Handled in-house before']

function PillList({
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
    <div className="flex flex-col gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          id={`${prefix}-${opt.toLowerCase().replace(/\s|\/|\+|\(|\)/g, '-')}`}
          type="button"
          onClick={() => onSelect(opt)}
          className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
            selected === opt
              ? 'border-brand-orange bg-orange-50 text-brand-orange'
              : 'border-gray-200 text-brand-ink hover:border-brand-orange/40 bg-white'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

export default function Step5B2B({ data, onChange, onNext, onBack }: Step5B2BProps) {
  const isValid = !!data.urgency && !!data.needsFormalQuote && !!data.currentProvider

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Requirements & timeline</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Almost there</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-brand-grey-mid mb-2">⏱️ When do you need this?</label>
          <PillList
            options={URGENCY_OPTIONS}
            selected={data.urgency || ''}
            onSelect={(v) => onChange({ urgency: v })}
            prefix="urgency"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-grey-mid mb-2">📄 Need a formal quotation / contract?</label>
          <div className="flex gap-2">
            {['Yes', 'No'].map((opt) => (
              <button
                key={opt}
                id={`formal-quote-${opt.toLowerCase()}`}
                type="button"
                onClick={() => onChange({ needsFormalQuote: opt })}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  data.needsFormalQuote === opt
                    ? 'border-brand-orange bg-brand-orange text-white shadow-md'
                    : 'border-gray-200 text-brand-ink hover:border-brand-orange/40'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-grey-mid mb-2">🔄 Currently using a logistics provider?</label>
          <PillList
            options={PROVIDER_OPTIONS}
            selected={data.currentProvider || ''}
            onSelect={(v) => onChange({ currentProvider: v })}
            prefix="provider"
          />
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button id="step5b2b-back" onClick={onBack} className="btn-ghost flex-shrink-0">← Back</button>
        <button
          id="step5b2b-next"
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
