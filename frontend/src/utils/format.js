export function toLocalDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function todayString() {
  return toLocalDateString(new Date())
}

export function tomorrowString() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return toLocalDateString(d)
}

export function formatPrice(n) {
  const num = Number(n)
  if (Number.isNaN(num)) return '₹0'
  const isWhole = Math.abs(num % 1) < 1e-9
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(num)
  return `₹${formatted}`
}

export function formatDistance(km) {
  const num = Number(km)
  if (!num || num === 0) return 'Here'
  return `${Number(num.toFixed(2))} km`
}

export function vehicleLabel(type) {
  switch (type) {
    case 'BIKE':
      return 'Bike'
    case 'CAR':
      return 'Car'
    case 'SUV':
      return 'SUV'
    default:
      return type || ''
  }
}
