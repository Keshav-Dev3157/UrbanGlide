'use client'

import { useState } from 'react'
import { QuoteFormData, buildB2CMessage, buildB2BMessage, openWhatsApp } from './whatsapp'
import ProgressBar from './ProgressBar'
import Step1Type from './Step1Type'
import Step2B2C from './Step2B2C'
import Step2B2B from './Step2B2B'
import Step3B2C from './Step3B2C'
import Step3B2B from './Step3B2B'
import Step4B2C from './Step4B2C'
import Step4B2B from './Step4B2B'
import Step5B2C from './Step5B2C'
import Step5B2B from './Step5B2B'
import Step6 from './Step6'

const TOTAL_STEPS = 6

export default function QuoteForm() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<QuoteFormData>({ services: [], specialRequirements: [] })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const type = formData.type as 'b2c' | 'b2b' | undefined

  const update = (updates: Partial<QuoteFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const next = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS))
  const back = () => setStep((s) => Math.max(s - 1, 1))

  const handleSelectType = (t: 'b2c' | 'b2b') => {
    update({ type: t })
    next()
  }

  const handleSubmit = () => {
    setIsSubmitting(true)
    try {
      const message =
        formData.type === 'b2c'
          ? buildB2CMessage(formData as Parameters<typeof buildB2CMessage>[0])
          : buildB2BMessage(formData as Parameters<typeof buildB2BMessage>[0])
      openWhatsApp(message)
      setSubmitted(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center gap-4 py-6">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="16" fill="#22C55E"/>
            <path d="M9 16l5 5 9-9" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold text-brand-ink font-heading">WhatsApp is opening!</h3>
          <p className="text-sm text-brand-grey-mid mt-1">
            Your quote request has been prepared. Complete the chat to confirm your booking.
          </p>
        </div>
        <p className="text-xs text-brand-grey-mid">
          Didn&apos;t open?{' '}
          <a
            href={`https://wa.me/919022495243`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-orange font-semibold underline"
          >
            Click here to WhatsApp us
          </a>
        </p>
        <button
          onClick={() => { setStep(1); setFormData({ services: [], specialRequirements: [] }); setSubmitted(false) }}
          className="btn-ghost text-sm"
        >
          Start a new quote
        </button>
      </div>
    )
  }

  return (
    <div>
      {step > 1 && <ProgressBar step={step} totalSteps={TOTAL_STEPS} />}

      <div className="animate-fade-in">
        {step === 1 && <Step1Type onSelect={handleSelectType} />}

        {step === 2 && type === 'b2c' && (
          <Step2B2C
            selected={formData.services || []}
            onChange={(services) => update({ services })}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 2 && type === 'b2b' && (
          <Step2B2B
            selected={formData.service || ''}
            onChange={(service) => update({ service })}
            onNext={next}
            onBack={back}
          />
        )}

        {step === 3 && type === 'b2c' && (
          <Step3B2C data={formData} onChange={update} onNext={next} onBack={back} />
        )}
        {step === 3 && type === 'b2b' && (
          <Step3B2B data={formData} onChange={update} onNext={next} onBack={back} />
        )}

        {step === 4 && type === 'b2c' && (
          <Step4B2C data={formData} onChange={update} onNext={next} onBack={back} />
        )}
        {step === 4 && type === 'b2b' && (
          <Step4B2B data={formData} onChange={update} onNext={next} onBack={back} />
        )}

        {step === 5 && type === 'b2c' && (
          <Step5B2C data={formData} onChange={update} onNext={next} onBack={back} />
        )}
        {step === 5 && type === 'b2b' && (
          <Step5B2B data={formData} onChange={update} onNext={next} onBack={back} />
        )}

        {step === 6 && type && (
          <Step6
            data={formData}
            onChange={update}
            onSubmit={handleSubmit}
            onBack={back}
            type={type}
            isSubmitting={isSubmitting}
          />
        )}
      </div>
    </div>
  )
}
