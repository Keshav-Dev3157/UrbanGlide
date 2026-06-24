'use client'

import { QuoteFormData } from './whatsapp'

interface Step3B2BProps {
  data: QuoteFormData
  onChange: (updates: Partial<QuoteFormData>) => void
  onNext: () => void
  onBack: () => void
}

const ROLES = ['HR', 'Admin', 'Operations', 'Owner / Director', 'Other']
const FROM_CITIES = ['Pune', 'Mumbai', 'Jalgaon', 'Delhi', 'Bangalore', 'Other']

export default function Step3B2B({ data, onChange, onNext, onBack }: Step3B2BProps) {
  const isValid = !!data.companyName && !!data.role && !!data.movingFrom && !!data.movingTo

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">Company & move details</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Help us understand your requirements</p>
      </div>

      <div className="space-y-3">
        <div>
          <label htmlFor="company-name" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">Company Name</label>
          <input
            type="text"
            id="company-name"
            placeholder="Your company name"
            value={data.companyName || ''}
            onChange={(e) => onChange({ companyName: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="your-role" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">Your Role</label>
          <select
            id="your-role"
            value={data.role || ''}
            onChange={(e) => onChange({ role: e.target.value })}
          >
            <option value="">Select your role</option>
            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="b2b-from" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">Moving From</label>
            <select
              id="b2b-from"
              value={data.movingFrom || ''}
              onChange={(e) => onChange({ movingFrom: e.target.value })}
            >
              <option value="">Select city</option>
              {FROM_CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="b2b-to" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">Moving To</label>
            <input
              type="text"
              id="b2b-to"
              placeholder="City / Pan-India"
              value={data.movingTo || ''}
              onChange={(e) => onChange({ movingTo: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label htmlFor="b2b-date" className="block text-xs font-semibold text-brand-grey-mid mb-1.5">Expected Move Date / Timeline</label>
          <input
            type="date"
            id="b2b-date"
            value={data.moveDate || ''}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => onChange({ moveDate: e.target.value })}
          />
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button id="step3b2b-back" onClick={onBack} className="btn-ghost flex-shrink-0">← Back</button>
        <button
          id="step3b2b-next"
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
