'use client'

interface ProgressBarProps {
  step: number
  totalSteps: number
}

export default function ProgressBar({ step, totalSteps }: ProgressBarProps) {
  const pct = Math.round(((step - 1) / (totalSteps - 1)) * 100)

  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold text-brand-grey-mid">
          Step {step} of {totalSteps}
        </span>
        <span className="text-xs font-bold text-brand-orange">{pct}%</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-brand-orange rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  )
}
