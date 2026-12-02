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

export function parseDateTime(str) {
  if (!str) return { date: '', time: '' }
  const [date = '', timePart = ''] = String(str).split('T')
  return { date, time: timePart.slice(0, 5) }
}

export function formatDateLong(dateStr) {
  if (!dateStr) return ''
  const [year, month, day] = dateStr.split('-').map(Number)
  const d = new Date(year, month - 1, day)
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d)
}

export function formatTimeShort(str) {
  if (!str) return ''
  return String(str).slice(0, 5)
}

export function durationHours(startTime, endTime) {
  if (!startTime || !endTime) return 0
  const [sh, sm] = startTime.split(':').map(Number)
  const [eh, em] = endTime.split(':').map(Number)
  const diffMins = (eh * 60 + em) - (sh * 60 + sm)
  return Math.round((diffMins / 60) * 100) / 100
}
