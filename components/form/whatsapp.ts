// ─── Types ────────────────────────────────────────────────────────────────────

export type Category = 'pm' | 'courier' | 'storage'
export type PMType = 'house' | 'office' | 'vehicle'
export type CityType = 'intercity' | 'outside'
export type CourierType = 'domestic' | 'international'
export type UserType = 'individual' | 'business'
export type BusinessService = 'office-shifting' | 'corporate-courier'

export interface QuoteFormData {
  // User type (first screen)
  userType?: UserType

  // Business fields
  businessService?: BusinessService
  companyName?: string
  role?: string
  email?: string

  // Navigation path (Individual)
  category?: Category
  pmType?: PMType
  cityType?: CityType
  courierType?: CourierType

  // Address & date (shared)
  movingFrom?: string
  movingTo?: string
  moveDate?: string

  // Pickup details (PM)
  floor?: string
  liftAvailable?: string

  // Size & items (PM)
  homeSize?: string
  officeSize?: string
  items?: string[]

  // Special requirements (array of strings)
  specialRequirements?: string[]

  // Vehicle (Car/Bike)
  vehicleName?: string
  vehicleInsurance?: string

  // Courier address (international)
  fromPincode?: string
  toPincode?: string

  // Courier shipment
  weight?: string

  // Courier material
  materialType?: string
  materialCustom?: string

  // Contact
  name?: string
  phone?: string
  city?: string
}

// ─── Constants ────────────────────────────────────────────────────────────────

const WHATSAPP_NUMBER = '919022495243'

const SPECIAL_REQ_LABELS: Record<string, string> = {
  '3-layer-packing': '3 Layer Packing',
  'dismantle-assemble': 'Dismantle & Assemble',
  'ac-tv-install': 'AC / TV Installation',
  'insurance': 'Insurance Needed',
  'data-security': 'IT / Data Security',
  'fragile': 'Fragile Item',
}

const MATERIAL_LABELS: Record<string, string> = {
  'documents': 'Documents',
  'clothes': 'Clothes / Apparel',
  'electronics': 'Electronics',
  'food': 'Food Items',
  'gifts': 'Gifts / Toys',
  'other': 'Other',
}

// ─── Message Builder ──────────────────────────────────────────────────────────

export function buildMessage(data: QuoteFormData): string {
  const firstName = data.name ? data.name.trim().split(' ')[0] : 'there'
  
  // Title / Greeting
  const lines: string[] = [
    `Welcome to Urban Glide, ${firstName}!`,
    '',
    'Here is the summary of your quote request:',
    '',
    '--- Service Details ---'
  ]

  // ── Business flows ──
  if (data.userType === 'business') {
    if (data.businessService === 'office-shifting') {
      lines.push('Service: Office Shifting (Corporate)')
      lines.push('')
      lines.push(`Company: ${data.companyName || '—'}`)
      lines.push(`Role: ${data.role || '—'}`)
      lines.push('')
      lines.push(`Pickup Location: ${data.movingFrom || '—'}`)
      lines.push(`Drop Location: ${data.movingTo || '—'}`)
      lines.push(`Preferred Date: ${data.moveDate || '—'}`)
      lines.push(`Pickup Floor: ${data.floor || '—'} | Lift: ${data.liftAvailable || '—'}`)
      lines.push('')
      lines.push(`Office Size: ${data.officeSize || '—'}`)
      if (data.items?.length) lines.push(`Key Items: ${data.items.join(', ')}`)
      if (data.specialRequirements?.length) {
        lines.push(`Requirements: ${data.specialRequirements.map(r => SPECIAL_REQ_LABELS[r] || r).join(', ')}`)
      }
    } else if (data.businessService === 'corporate-courier') {
      lines.push(`Service: Corporate Courier (${data.courierType === 'international' ? 'International' : 'Domestic'})`)
      lines.push('')
      lines.push(`Company: ${data.companyName || '—'}`)
      lines.push(`Role: ${data.role || '—'}`)
      lines.push('')
      lines.push(`Pickup Location: ${data.movingFrom || '—'}${data.fromPincode ? ` (Pin: ${data.fromPincode})` : ''}`)
      lines.push(`Drop Location: ${data.movingTo || '—'}${data.toPincode ? ` (Pin: ${data.toPincode})` : ''}`)
      lines.push(`Preferred Date: ${data.moveDate || '—'}`)
      lines.push('')
      lines.push(`Approx Weight: ${data.weight || '—'}`)
      const mat = data.materialType === 'other' ? data.materialCustom || '—' : MATERIAL_LABELS[data.materialType || ''] || data.materialType || '—'
      lines.push(`Material Type: ${mat}`)
      if (data.specialRequirements?.length) {
        lines.push(`Requirements: ${data.specialRequirements.map(r => SPECIAL_REQ_LABELS[r] || r).join(', ')}`)
      }
    }
  } else {
    // ── Individual flows ──
    if (data.category === 'pm') {
      if (data.pmType === 'house') {
        lines.push(`Service: House Shifting (${data.cityType === 'intercity' ? 'Intercity' : 'Outside City'})`)
        lines.push('')
        lines.push(`Pickup Location: ${data.movingFrom || '—'}`)
        lines.push(`Drop Location: ${data.movingTo || '—'}`)
        lines.push(`Preferred Date: ${data.moveDate || '—'}`)
        lines.push(`Pickup Floor: ${data.floor || '—'} | Lift: ${data.liftAvailable || '—'}`)
        lines.push('')
        lines.push(`Home Size: ${data.homeSize || '—'}`)
        if (data.items?.length) {
          lines.push(`Key Items: ${data.items.join(', ')}`)
        }
        if (data.specialRequirements?.length) {
          lines.push(`Requirements: ${data.specialRequirements.map(r => SPECIAL_REQ_LABELS[r] || r).join(', ')}`)
        }
      } else if (data.pmType === 'office') {
        lines.push(`Service: Office Shifting (${data.cityType === 'intercity' ? 'Intercity' : 'Outside City'})`)
        lines.push('')
        lines.push(`Pickup Location: ${data.movingFrom || '—'}`)
        lines.push(`Drop Location: ${data.movingTo || '—'}`)
        lines.push(`Preferred Date: ${data.moveDate || '—'}`)
        lines.push(`Pickup Floor: ${data.floor || '—'} | Lift: ${data.liftAvailable || '—'}`)
        lines.push('')
        lines.push(`Office Size: ${data.officeSize || '—'}`)
        if (data.items?.length) {
          lines.push(`Key Items: ${data.items.join(', ')}`)
        }
        if (data.specialRequirements?.length) {
          lines.push(`Requirements: ${data.specialRequirements.map(r => SPECIAL_REQ_LABELS[r] || r).join(', ')}`)
        }
      } else if (data.pmType === 'vehicle') {
        lines.push('Service: Car / Bike Transport')
        lines.push('')
        lines.push(`Pickup Location: ${data.movingFrom || '—'}`)
        lines.push(`Drop Location: ${data.movingTo || '—'}`)
        lines.push(`Preferred Date: ${data.moveDate || '—'}`)
        lines.push('')
        lines.push(`Vehicle Details: ${data.vehicleName || '—'}`)
        lines.push(`Insurance Required: ${data.vehicleInsurance || '—'}`)
      }
    } else if (data.category === 'courier') {
      if (data.courierType === 'domestic') {
        lines.push('Service: Domestic Courier')
        lines.push('')
        lines.push(`Pickup Location: ${data.movingFrom || '—'}`)
        lines.push(`Drop Location: ${data.movingTo || '—'}`)
        lines.push(`Preferred Date: ${data.moveDate || '—'}`)
        lines.push('')
        lines.push(`Approx Weight: ${data.weight || '—'}`)
        const mat = data.materialType === 'other' ? data.materialCustom || '—' : MATERIAL_LABELS[data.materialType || ''] || data.materialType || '—'
        lines.push(`Material Type: ${mat}`)
      } else {
        lines.push('Service: International Courier')
        lines.push('')
        lines.push(`Pickup Location: ${data.movingFrom || '—'}${data.fromPincode ? ` (Pin: ${data.fromPincode})` : ''}`)
        lines.push(`Drop Location: ${data.movingTo || '—'}${data.toPincode ? ` (Pin: ${data.toPincode})` : ''}`)
        lines.push(`Preferred Date: ${data.moveDate || '—'}`)
        lines.push('')
        lines.push(`Approx Weight: ${data.weight || '—'}`)
        const mat = data.materialType === 'other' ? data.materialCustom || '—' : MATERIAL_LABELS[data.materialType || ''] || data.materialType || '—'
        lines.push(`Material Type: ${mat}`)
      }
      if (data.specialRequirements?.length) {
        lines.push(`Requirements: ${data.specialRequirements.map(r => SPECIAL_REQ_LABELS[r] || r).join(', ')}`)
      }
    } else if (data.category === 'storage') {
      lines.push('Service: Storage Enquiry')
    }
  }

  // ── Contact ──
  lines.push('')
  lines.push('--- Contact Information ---')
  lines.push(`Name: ${data.name || '—'}`)
  lines.push(`WhatsApp: +91 ${data.phone || '—'}`)
  if (data.email) lines.push(`Email: ${data.email}`)
  if (data.city) lines.push(`City: ${data.city}`)

  return lines.join('\n')
}

export function openWhatsApp(message: string): void {
  const encoded = encodeURIComponent(message)
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
  window.open(url, '_blank', 'noopener,noreferrer')
}
