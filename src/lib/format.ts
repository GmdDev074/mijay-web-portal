export function formatPKR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`
}

export function discountPercent(price: number, oldPrice?: number): number | null {
  if (!oldPrice || oldPrice <= price) return null
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

export function pakistaniPhoneValid(phone: string): boolean {
  const cleaned = phone.replace(/[\s-]/g, '')
  return /^(\+92|0)?3\d{9}$/.test(cleaned)
}

export function normalizePhone(phone: string): string {
  const cleaned = phone.replace(/[\s-]/g, '')
  if (cleaned.startsWith('+92')) return cleaned.slice(1)
  if (cleaned.startsWith('0')) return `92${cleaned.slice(1)}`
  if (cleaned.startsWith('3')) return `92${cleaned}`
  return cleaned
}

export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}

export const CATEGORY_LABELS: Record<string, string> = {
  all: 'All Footwear',
  'new-arrivals': 'New Arrivals',
  flats: 'Flats',
  heels: 'Heels',
  pumps: 'Pumps',
  wedges: 'Wedges',
  'last-pairs': 'Last Pairs',
  'shoe-bag-combo': 'Shoe & Bag Combo',
}

export const PROVINCES = [
  'Punjab',
  'Sindh',
  'Khyber Pakhtunkhwa',
  'Balochistan',
  'Islamabad Capital Territory',
  'Gilgit-Baltistan',
  'Azad Jammu & Kashmir',
]
