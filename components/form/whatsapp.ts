export interface B2CFormData {
  type: 'b2c'
  services: string[]
  movingFrom: string
  movingTo: string
  moveDate: string
  floor: string
  liftAvailable: string
  volume: string
  specialRequirements: string[]
  name: string
  phone: string
}

export interface B2BFormData {
  type: 'b2b'
  service: string
  companyName: string
  role: string
  movingFrom: string
  movingTo: string
  moveDate: string
  scale: string
  urgency: string
  needsFormalQuote: string
  currentProvider: string
  name: string
  phone: string
  email: string
}

export type QuoteFormData = Partial<Omit<B2CFormData, 'type'> & Omit<B2BFormData, 'type'>> & { type?: 'b2c' | 'b2b' }
const WHATSAPP_NUMBER = '919022495243'

export function buildB2CMessage(data: Partial<B2CFormData>): string {
  const services = data.services?.join(', ') || 'Not specified'
  const special = data.specialRequirements?.length
    ? data.specialRequirements.join(', ')
    : 'None'

  return `New Lead — Urban Glide

Type: Individual / Family
Service(s): ${services}
From: ${data.movingFrom || '—'}  →  To: ${data.movingTo || '—'}
Move date: ${data.moveDate || 'Not specified'}
Floor (pickup): ${data.floor || '—'} | Lift: ${data.liftAvailable || '—'}
Volume: ${data.volume || 'Not specified'}
Special: ${special}
---
Name: ${data.name || '—'}
WhatsApp: ${data.phone || '—'}`
}

export function buildB2BMessage(data: Partial<B2BFormData>): string {
  return `New Business Lead — Urban Glide

Type: Business / Corporate
Company: ${data.companyName || '—'}
Service: ${data.service || '—'}
Role: ${data.role || '—'}
From: ${data.movingFrom || '—'}  →  To: ${data.movingTo || '—'}
Scale / Volume: ${data.scale || '—'}
Urgency: ${data.urgency || '—'} | Quote/Contract: ${data.needsFormalQuote || '—'}
Currently using provider: ${data.currentProvider || '—'}
---
Contact: ${data.name || '—'}
Number: ${data.phone || '—'}
Email: ${data.email || 'Not provided'}`
}

export function openWhatsApp(message: string): void {
  const encoded = encodeURIComponent(message)
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
  window.open(url, '_blank', 'noopener,noreferrer')
}
