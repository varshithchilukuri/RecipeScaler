import { NUTRITION_TABLE, UNIT_WEIGHTS } from '../data/nutrition'
import { DENSITY_TABLE } from '../data/densities'
import { UNIT_DEFINITIONS } from '../data/units'

export function estimateNutrition(ingredient, scaleFactor = 1) {
  const { quantity, unit, name } = ingredient
  if (!quantity || !name) return null

  const scaledQty = quantity * scaleFactor
  const nutritionPer100g = findNutrition(name)
  if (!nutritionPer100g) return null

  let grams = 0

  if (!unit) {
    // Unitless (e.g., "3 eggs")
    const unitWeight = findUnitWeight(name)
    grams = scaledQty * (unitWeight || 100)
  } else {
    const unitDef = UNIT_DEFINITIONS[unit]
    if (!unitDef) return null

    if (unitDef.type === 'weight') {
      grams = scaledQty * unitDef.g
    } else if (unitDef.type === 'volume') {
      const density = findDensity(name)
      if (!density) return null
      const ml = scaledQty * unitDef.ml
      grams = (ml / 236.588) * density
    }
  }

  const factor = grams / 100
  return {
    calories: Math.round(nutritionPer100g.calories * factor),
    protein: Math.round(nutritionPer100g.protein * factor * 10) / 10,
    carbs: Math.round(nutritionPer100g.carbs * factor * 10) / 10,
    fat: Math.round(nutritionPer100g.fat * factor * 10) / 10,
    fiber: Math.round(nutritionPer100g.fiber * factor * 10) / 10,
  }
}

export function estimateRecipeNutrition(ingredients, scaleFactor = 1) {
  const totals = { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  let estimatedCount = 0
  const nonHeaders = ingredients.filter(i => !i.isGroupHeader)

  for (const ingredient of nonHeaders) {
    const est = estimateNutrition(ingredient, scaleFactor)
    if (est) {
      estimatedCount++
      totals.calories += est.calories
      totals.protein += est.protein
      totals.carbs += est.carbs
      totals.fat += est.fat
      totals.fiber += est.fiber
    }
  }

  // Round totals
  totals.protein = Math.round(totals.protein * 10) / 10
  totals.carbs = Math.round(totals.carbs * 10) / 10
  totals.fat = Math.round(totals.fat * 10) / 10
  totals.fiber = Math.round(totals.fiber * 10) / 10

  return {
    totals,
    estimatedCount,
    totalIngredients: nonHeaders.length,
    isPartial: estimatedCount < nonHeaders.length,
  }
}

function findNutrition(name) {
  if (!name) return null
  const normalized = name.toLowerCase().trim()
  if (NUTRITION_TABLE[normalized]) return NUTRITION_TABLE[normalized]
  for (const [key, val] of Object.entries(NUTRITION_TABLE)) {
    if (normalized.includes(key) || key.includes(normalized)) return val
  }
  return null
}

function findUnitWeight(name) {
  if (!name) return null
  const normalized = name.toLowerCase().trim()
  if (UNIT_WEIGHTS[normalized]) return UNIT_WEIGHTS[normalized]
  for (const [key, val] of Object.entries(UNIT_WEIGHTS)) {
    if (normalized.includes(key) || key.includes(normalized)) return val
  }
  return null
}

function findDensity(name) {
  if (!name) return null
  const normalized = name.toLowerCase().trim()
  if (DENSITY_TABLE[normalized]) return DENSITY_TABLE[normalized]
  for (const [key, density] of Object.entries(DENSITY_TABLE)) {
    if (normalized.includes(key) || key.includes(normalized)) return density
  }
  return null
}
