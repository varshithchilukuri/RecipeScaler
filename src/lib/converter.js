import { UNIT_DEFINITIONS, PREFERRED_DISPLAY } from '../data/units'
import { DENSITY_TABLE } from '../data/densities'

export function convertUnit(quantity, fromUnit, toSystem, ingredientName = null) {
  if (quantity === null || quantity === undefined) return { quantity, unit: fromUnit, display: fromUnit }
  const from = UNIT_DEFINITIONS[fromUnit]
  if (!from) return { quantity, unit: fromUnit, display: fromUnit }

  if (from.type === 'volume') {
    const ml = quantity * from.ml

    // For metric: try volume-to-weight if density known
    if (toSystem === 'metric') {
      const density = findDensity(ingredientName)
      if (density) {
        const grams = (ml / 236.588) * density
        return pickBestUnit(grams, 'weight', toSystem)
      }
      return pickBestUnit(ml, 'volume', toSystem)
    }

    // For imperial
    return pickBestUnit(ml, 'volume', toSystem)
  }

  if (from.type === 'weight') {
    const grams = quantity * from.g
    return pickBestUnit(grams, 'weight', toSystem)
  }

  return { quantity, unit: fromUnit, display: fromUnit }
}

function pickBestUnit(baseValue, type, system) {
  // baseValue is in ml (volume) or g (weight)
  const tiers = PREFERRED_DISPLAY[system]?.[type]
  if (!tiers) return { quantity: Math.round(baseValue * 100) / 100, unit: type === 'volume' ? 'ml' : 'g', display: type === 'volume' ? 'ml' : 'g' }

  for (const tier of tiers) {
    if (baseValue >= tier.min) {
      const def = UNIT_DEFINITIONS[tier.unit]
      const converted = type === 'volume'
        ? baseValue / def.ml
        : baseValue / def.g
      return {
        quantity: Math.round(converted * 100) / 100,
        unit: tier.unit,
        display: tier.unit,
      }
    }
  }

  // Fallback to smallest unit
  const last = tiers[tiers.length - 1]
  const def = UNIT_DEFINITIONS[last.unit]
  const converted = type === 'volume' ? baseValue / def.ml : baseValue / def.g
  return { quantity: Math.round(converted * 100) / 100, unit: last.unit, display: last.unit }
}

function findDensity(ingredientName) {
  if (!ingredientName) return null
  const normalized = ingredientName.toLowerCase().trim()

  // Direct match
  if (DENSITY_TABLE[normalized]) return DENSITY_TABLE[normalized]

  // Partial match
  for (const [key, density] of Object.entries(DENSITY_TABLE)) {
    if (normalized.includes(key) || key.includes(normalized)) return density
  }
  return null
}

export function isVolumeUnit(unit) {
  return UNIT_DEFINITIONS[unit]?.type === 'volume'
}

export function isWeightUnit(unit) {
  return UNIT_DEFINITIONS[unit]?.type === 'weight'
}

export function getUnitSystem(unit) {
  const imperialVolume = ['tsp', 'tbsp', 'floz', 'cup', 'pint', 'quart', 'gallon']
  const imperialWeight = ['oz', 'lb']
  if (imperialVolume.includes(unit) || imperialWeight.includes(unit)) return 'imperial'
  return 'metric'
}
