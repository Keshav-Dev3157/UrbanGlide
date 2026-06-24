'use client'

import { useState } from 'react'

interface Step2B2BProps {
  selected: string
  onChange: (service: string) => void
  onNext: () => void
  onBack: () => void
}

const SERVICES = [
  { id: 'office-relocation', emoji: '🏢', title: 'Office Relocation', desc: 'Full office move, IT & furniture' },
  { id: 'employee-relocation', emoji: '👥', title: 'Employee Relocation', desc: 'Staff housing & shifting support' },
  { id: 'supply-chain', emoji: '🚚', title: 'Supply Chain & Distribution', desc: 'Last-mile, bulk transport' },
  { id: 'warehousing', emoji: '🏭', title: 'Warehousing', desc: 'Secure storage & inventory mgmt' },
  { id: 'courier', emoji: '📬', title: 'Courier Services', desc: 'Domestic & international' },
  { id: 'logistics-contract', emoji: '🔁', title: 'Ongoing Logistics Contract', desc: 'Monthly / annual partnership' },
]

export default function Step2B2B({ selected, onChange, onNext, onBack }: Step2B2BProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-brand-ink font-heading">What service do you need?</h3>
        <p className="text-sm text-brand-grey-mid mt-0.5">Select the most relevant option</p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {SERVICES.map((svc) => {
          const isActive = selected === svc.id
          return (
            <button
              key={svc.id}
              id={`b2b-service-${svc.id}`}
              onClick={() => onChange(svc.id)}
              className={`relative flex flex-col items-start gap-1.5 p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer
                ${isActive
                  ? 'border-brand-orange bg-orange-50 scale-[1.02]'
                  : 'border-gray-200 bg-white hover:border-brand-orange/40'
                }`}
              aria-pressed={isActive}
            >
              <span className="text-2xl">{svc.emoji}</span>
              <span className={`font-bold text-xs font-heading leading-tight ${isActive ? 'text-brand-orange' : 'text-brand-ink'}`}>
                {svc.title}
              </span>
              <span className="text-xs text-brand-grey-mid leading-snug">{svc.desc}</span>
              {isActive && (
                <span className="absolute top-2 right-2 w-4 h-4 bg-brand-orange rounded-full flex items-center justify-center">
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                    <path d="M1.5 4l1.5 1.5 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="flex gap-2 pt-1">
        <button id="step2b2b-back" onClick={onBack} className="btn-ghost flex-shrink-0">← Back</button>
        <button
          id="step2b2b-next"
          onClick={onNext}
          disabled={!selected}
          className={`btn-primary flex-1 ${!selected ? 'opacity-50 cursor-not-allowed shadow-none' : ''}`}
        >
          Continue →
        </button>
      </div>
    </div>
  )
}
