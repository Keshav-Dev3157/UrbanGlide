interface ProgressBarProps {
  step: number
  totalSteps: number
}

export default function ProgressBar({ step, totalSteps }: ProgressBarProps) {
  const pct = Math.round((step / totalSteps) * 100)

  return (
    <div className="space-y-2 mb-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-brand-grey-mid">
          Step {step} of {totalSteps}
        </span>
        <span className="text-xs font-bold text-brand-orange">{pct}%</span>
      </div>
      <div className="h-1.5 bg-brand-grey-light rounded-full overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="h-full bg-gradient-to-r from-brand-red to-brand-orange rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      {/* Step dots */}
      <div className="flex justify-between mt-1">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i + 1 < step
                ? 'bg-brand-orange flex-1 mx-0.5'
                : i + 1 === step
                ? 'bg-brand-orange w-4 mx-0.5'
                : 'bg-brand-grey-border flex-1 mx-0.5'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
