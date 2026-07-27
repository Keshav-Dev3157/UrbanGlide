'use client'

import { useState } from 'react'
import { QuoteFormData, buildMessage, openWhatsApp } from './whatsapp'
import ProgressBar from './ProgressBar'
import Icon from '@/components/Icon'

// Category selectors
import UserTypeSelect from './category/UserTypeSelect'
import CategorySelect from './category/CategorySelect'
import PMSubSelect from './category/PMSubSelect'
import CityTypeSelect from './category/CityTypeSelect'
import CourierTypeSelect from './category/CourierTypeSelect'

// Shared steps
import AddressDateStep from './shared/AddressDateStep'
import ContactStep from './shared/ContactStep'

// Packers & Movers steps
import HouseSizeStep from './packers/HouseSizeStep'
import OfficeSizeStep from './packers/OfficeSizeStep'
import HouseSpecialReq from './packers/HouseSpecialReq'
import OfficeSpecialReq from './packers/OfficeSpecialReq'
import VehicleStep from './packers/VehicleStep'

// Courier steps
import CourierAddressStep from './courier/CourierAddressStep'
import ShipmentStep from './courier/ShipmentStep'
import MaterialStep from './courier/MaterialStep'
import CourierSpecialReq from './courier/CourierSpecialReq'

// Business steps
import BusinessServiceSelect from './business/BusinessServiceSelect'
import BusinessOfficeDetails from './business/BusinessOfficeDetails'
import BusinessSpecialReq from './business/BusinessSpecialReq'
import BusinessCourierDetails from './business/BusinessCourierDetails'
import BusinessContactStep from './business/BusinessContactStep'

// ─── Screen names (path-based) ───────────────────────────────────────────────
type Screen =
  // First screen
  | 'user-type'
  // Category selections
  | 'cat-select'
  | 'pm-sub-select'
  | 'city-type-select'
  | 'courier-type-select'
  // Packers & Movers
  | 'pm-address'
  | 'pm-house-size'
  | 'pm-office-size'
  | 'pm-house-req'
  | 'pm-office-req'
  | 'pm-vehicle'
  // Courier
  | 'courier-address'
  | 'courier-shipment'
  | 'courier-material'
  | 'courier-req'
  // Business
  | 'biz-service-select'
  | 'biz-address'
  | 'biz-office-details'
  | 'biz-courier-type'
  | 'biz-courier-details'
  | 'biz-courier-address'
  | 'biz-courier-shipment'
  | 'biz-courier-material'
  | 'biz-courier-req'
  | 'biz-special-req'
  | 'biz-contact'
  // Shared
  | 'storage-placeholder'
  | 'contact'

// Map each screen to a step number & total steps for the progress bar
function getProgress(screen: Screen, data: QuoteFormData): { step: number; total: number } {
  const { category, pmType, cityType } = data

  // Storage: 2 screens total
  if (category === 'storage') {
    if (screen === 'cat-select') return { step: 1, total: 2 }
    return { step: 2, total: 2 }
  }

  // Courier: 6 screens total
  if (category === 'courier') {
    const map: Partial<Record<Screen, number>> = {
      'cat-select': 1,
      'courier-type-select': 2,
      'courier-address': 3,
      'courier-shipment': 4,
      'courier-material': 5,
      'courier-req': 6,
      contact: 7,
    }
    return { step: map[screen] ?? 1, total: 7 }
  }

  // PM - vehicle: 5 screens
  if (category === 'pm' && pmType === 'vehicle') {
    const map: Partial<Record<Screen, number>> = {
      'cat-select': 1,
      'pm-sub-select': 2,
      'pm-address': 3,
      'pm-vehicle': 4,
      contact: 5,
    }
    return { step: map[screen] ?? 1, total: 5 }
  }

  // PM - house or office: 7 screens
  if (category === 'pm' && (pmType === 'house' || pmType === 'office')) {
    const map: Partial<Record<Screen, number>> = {
      'cat-select': 1,
      'pm-sub-select': 2,
      'city-type-select': 3,
      'pm-address': 4,
      'pm-house-size': 5,
      'pm-office-size': 5,
      'pm-house-req': 6,
      'pm-office-req': 6,
      contact: 7,
    }
    return { step: map[screen] ?? 1, total: 7 }
  }

  // Business — office shifting: 6 steps
  if (data.userType === 'business' && data.businessService === 'office-shifting') {
    const map: Partial<Record<Screen, number>> = {
      'biz-service-select': 1,
      'biz-address': 2,
      'biz-office-details': 3,
      'biz-special-req': 4,
      'biz-contact': 5,
    }
    return { step: map[screen] ?? 1, total: 5 }
  }

  // Business — corporate courier: 7 steps
  if (data.userType === 'business' && data.businessService === 'corporate-courier') {
    const map: Partial<Record<Screen, number>> = {
      'biz-service-select': 1,
      'biz-courier-type': 2,
      'biz-courier-details': 3,
      'biz-courier-address': 4,
      'biz-courier-shipment': 5,
      'biz-courier-material': 6,
      'biz-courier-req': 7,
      'biz-contact': 8,
    }
    return { step: map[screen] ?? 1, total: 8 }
  }

  // Business — service not yet chosen
  if (data.userType === 'business') {
    return { step: 1, total: 5 }
  }

  // Default / selection screens
  return { step: 1, total: 7 }
}

export default function QuoteForm() {
  const [screen, setScreen] = useState<Screen>('user-type')
  const [history, setHistory] = useState<Screen[]>([])
  const [formData, setFormData] = useState<QuoteFormData>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const update = (updates: Partial<QuoteFormData>) =>
    setFormData((prev) => ({ ...prev, ...updates }))

  const go = (next: Screen) => {
    setHistory((h) => [...h, screen])
    setScreen(next)
  }

  const back = () => {
    if (history.length === 0) return
    setScreen(history[history.length - 1])
    setHistory((h) => h.slice(0, -1))
  }

  const handleSubmit = () => {
    setIsSubmitting(true)
    try {
      const msg = buildMessage(formData)
      openWhatsApp(msg)
      setSubmitted(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const reset = () => {
    setScreen('user-type')
    setHistory([])
    setFormData({})
    setSubmitted(false)
  }

  // ── Success screen ──────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center gap-4 py-6">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="16" fill="#22C55E" />
            <path d="M9 16l5 5 9-9" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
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
            href="https://wa.me/919022495243"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-orange font-semibold underline"
          >
            Click here to WhatsApp us
          </a>
        </p>
        <button onClick={reset} className="btn-ghost text-sm">
          Start a new quote
        </button>
      </div>
    )
  }

  const { step, total } = getProgress(screen, formData)

  return (
    <div>
      {screen !== 'user-type' && screen !== 'cat-select' && <ProgressBar step={step} totalSteps={total} />}

      <div className="animate-fade-in" key={screen}>

        {/* ── Screen 1: Individual or Business ── */}
        {screen === 'user-type' && (
          <UserTypeSelect
            onSelect={(type) => {
              update({ userType: type })
              if (type === 'individual') go('cat-select')
              else go('biz-service-select')
            }}
          />
        )}

        {/* ── Screen 2: Category Select (Individual path) ── */}
        {screen === 'cat-select' && (
          <CategorySelect
            onSelect={(cat) => {
              update({ category: cat })
              if (cat === 'pm') go('pm-sub-select')
              else if (cat === 'courier') go('courier-type-select')
              else go('storage-placeholder')
            }}
            onBack={back}
          />
        )}

        {/* ── PM sub-select ── */}
        {screen === 'pm-sub-select' && (
          <PMSubSelect
            onSelect={(pmType) => {
              update({ pmType })
              if (pmType === 'vehicle') go('pm-address')
              else go('city-type-select')
            }}
            onBack={back}
          />
        )}

        {/* ── City type (intercity / outside) ── */}
        {screen === 'city-type-select' && formData.pmType && formData.pmType !== 'vehicle' && (
          <CityTypeSelect
            pmType={formData.pmType}
            onSelect={(cityType) => {
              update({ cityType })
              go('pm-address')
            }}
            onBack={back}
          />
        )}

        {/* ── PM Address / Date / Floor / Lift ── */}
        {screen === 'pm-address' && (
          <AddressDateStep
            data={formData}
            onChange={update}
            onNext={() => {
              if (formData.pmType === 'house') go('pm-house-size')
              else if (formData.pmType === 'office') go('pm-office-size')
              else go('pm-vehicle')
            }}
            onBack={back}
            title={
              formData.pmType === 'house'
                ? 'House Shifting — Pickup & Drop'
                : formData.pmType === 'office'
                ? 'Office Shifting — Pickup & Drop'
                : 'Vehicle Transport — Pickup & Drop'
            }
            subtitle="Fill in the pickup and drop details"
            showFloorLift={formData.pmType !== 'vehicle'}
          />
        )}

        {/* ── House size + items ── */}
        {screen === 'pm-house-size' && (
          <HouseSizeStep
            data={formData}
            onChange={update}
            onNext={() => go('pm-house-req')}
            onBack={back}
          />
        )}

        {/* ── Office size + items ── */}
        {screen === 'pm-office-size' && (
          <OfficeSizeStep
            data={formData}
            onChange={update}
            onNext={() => go('pm-office-req')}
            onBack={back}
          />
        )}

        {/* ── House special requirements ── */}
        {screen === 'pm-house-req' && formData.cityType && (
          <HouseSpecialReq
            data={formData}
            onChange={update}
            onNext={() => go('contact')}
            onBack={back}
            cityType={formData.cityType}
          />
        )}

        {/* ── Office special requirements ── */}
        {screen === 'pm-office-req' && formData.cityType && (
          <OfficeSpecialReq
            data={formData}
            onChange={update}
            onNext={() => go('contact')}
            onBack={back}
            cityType={formData.cityType}
          />
        )}

        {/* ── Vehicle details ── */}
        {screen === 'pm-vehicle' && (
          <VehicleStep
            data={formData}
            onChange={update}
            onNext={() => go('contact')}
            onBack={back}
          />
        )}

        {/* ── Courier type select ── */}
        {screen === 'courier-type-select' && (
          <CourierTypeSelect
            onSelect={(courierType) => {
              update({ courierType })
              go('courier-address')
            }}
            onBack={back}
          />
        )}

        {/* ── Courier address + date ── */}
        {screen === 'courier-address' && formData.courierType && (
          <CourierAddressStep
            data={formData}
            onChange={update}
            onNext={() => go('courier-shipment')}
            onBack={back}
            courierType={formData.courierType}
          />
        )}

        {/* ── Courier shipment weight ── */}
        {screen === 'courier-shipment' && (
          <ShipmentStep
            data={formData}
            onChange={update}
            onNext={() => go('courier-material')}
            onBack={back}
          />
        )}

        {/* ── Courier material type ── */}
        {screen === 'courier-material' && formData.courierType && (
          <MaterialStep
            data={formData}
            onChange={update}
            onNext={() => go('courier-req')}
            onBack={back}
            courierType={formData.courierType}
          />
        )}

        {/* ── Courier special requirements ── */}
        {screen === 'courier-req' && (
          <CourierSpecialReq
            data={formData}
            onChange={update}
            onNext={() => go('contact')}
            onBack={back}
          />
        )}

        {/* ════════════════════════════════════════
            BUSINESS FLOW SCREENS
            ════════════════════════════════════════ */}

        {/* ── Business: Service Select ── */}
        {screen === 'biz-service-select' && (
          <BusinessServiceSelect
            onSelect={(svc) => {
              update({ businessService: svc })
              if (svc === 'office-shifting') go('biz-address')
              else go('biz-courier-type')
            }}
            onBack={back}
          />
        )}

        {/* ── Business: Office Shifting — Address & Date ── */}
        {screen === 'biz-address' && (
          <AddressDateStep
            data={formData}
            onChange={update}
            onNext={() => go('biz-office-details')}
            onBack={back}
            title="Office Shifting — Pickup & Drop"
            subtitle="Enter your office pickup and drop addresses"
          />
        )}

        {/* ── Business: Office Details (company, size, items) ── */}
        {screen === 'biz-office-details' && (
          <BusinessOfficeDetails
            data={formData}
            onChange={update}
            onNext={() => go('biz-special-req')}
            onBack={back}
          />
        )}

        {/* ── Business: Special Requirements ── */}
        {screen === 'biz-special-req' && (
          <BusinessSpecialReq
            data={formData}
            onChange={update}
            onNext={() => go('biz-contact')}
            onBack={back}
          />
        )}

        {/* ── Business: Corporate Courier — Type ── */}
        {screen === 'biz-courier-type' && (
          <CourierTypeSelect
            onSelect={(courierType) => {
              update({ courierType })
              go('biz-courier-details')
            }}
            onBack={back}
          />
        )}

        {/* ── Business: Corporate Courier — Details (company name) ── */}
        {screen === 'biz-courier-details' && (
          <BusinessCourierDetails
            data={formData}
            onChange={update}
            onNext={() => go('biz-courier-address')}
            onBack={back}
          />
        )}

        {/* ── Business: Corporate Courier — Address ── */}
        {screen === 'biz-courier-address' && formData.courierType && (
          <CourierAddressStep
            data={formData}
            onChange={update}
            onNext={() => go('biz-courier-shipment')}
            onBack={back}
            courierType={formData.courierType}
          />
        )}

        {/* ── Business: Corporate Courier — Shipment weight ── */}
        {screen === 'biz-courier-shipment' && (
          <ShipmentStep
            data={formData}
            onChange={update}
            onNext={() => go('biz-courier-material')}
            onBack={back}
          />
        )}

        {/* ── Business: Corporate Courier — Material ── */}
        {screen === 'biz-courier-material' && formData.courierType && (
          <MaterialStep
            data={formData}
            onChange={update}
            onNext={() => go('biz-courier-req')}
            onBack={back}
            courierType={formData.courierType}
          />
        )}

        {/* ── Business: Corporate Courier — Special Req ── */}
        {screen === 'biz-courier-req' && (
          <CourierSpecialReq
            data={formData}
            onChange={update}
            onNext={() => go('biz-contact')}
            onBack={back}
          />
        )}

        {/* ── Business: Contact (with email) ── */}
        {screen === 'biz-contact' && (
          <BusinessContactStep
            data={formData}
            onChange={update}
            onSubmit={handleSubmit}
            onBack={back}
            isSubmitting={isSubmitting}
          />
        )}


        {/* ── Storage placeholder ── */}
        {screen === 'storage-placeholder' && (
          <div className="space-y-5 text-center py-4">
            <span className="flex justify-center"><Icon name="store" className="w-12 h-12 text-brand-orange" /></span>
            <div>
              <h3 className="text-lg font-bold text-brand-ink font-heading">Storage — Coming Soon!</h3>
              <p className="text-sm text-brand-grey-mid mt-1">
                Our storage booking will be live very soon. In the meantime, chat with us on WhatsApp and we&apos;ll sort it out instantly.
              </p>
            </div>
            <a
              id="storage-whatsapp"
              href="https://wa.me/919022495243?text=Hi%20UrbanGlide%2C%20I%27m%20interested%20in%20storage%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center gap-3 inline-flex"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat with us on WhatsApp
            </a>
            <button onClick={back} className="btn-ghost w-full justify-center">
              ← Back
            </button>
          </div>
        )}

        {/* ── Contact (final step) ── */}
        {screen === 'contact' && (
          <ContactStep
            data={formData}
            onChange={update}
            onSubmit={handleSubmit}
            onBack={back}
            isSubmitting={isSubmitting}
          />
        )}
      </div>
    </div>
  )
}
