const FRACTION_MAP = [
  [0.125, '1/8'],
  [0.167, '1/6'],
  [0.25, '1/4'],
  [0.333, '1/3'],
  [0.375, '3/8'],
  [0.5, '1/2'],
  [0.625, '5/8'],
  [0.667, '2/3'],
  [0.75, '3/4'],
  [0.875, '7/8'],
]

export function formatQuantity(value) {
  if (value === null || value === undefined) return ''
  if (value === 0) return '0'

  const whole = Math.floor(value)
  const decimal = Math.round((value - whole) * 1000) / 1000

  if (decimal < 0.02) {
    return `${whole}`
  }

  // Find closest fraction within tolerance
  const closest = FRACTION_MAP.find(
    ([key]) => Math.abs(key - decimal) < 0.03
  )

  if (closest) {
    return whole === 0 ? closest[1] : `${whole} ${closest[1]}`
  }

  // Fallback: round to sensible precision
  if (value < 10) {
    return value.toFixed(2).replace(/\.?0+$/, '')
  }
  return Math.round(value).toString()
}

export function formatRange(qty1, qty2) {
  if (qty2 === null || qty2 === undefined) return formatQuantity(qty1)
  return `${formatQuantity(qty1)}-${formatQuantity(qty2)}`
}
