import { CATEGORY_RULES, DEFAULT_CATEGORY } from '../data/categories'

export function categorizeIngredient(ingredientName) {
  if (!ingredientName) return DEFAULT_CATEGORY
  const normalized = ingredientName.toLowerCase()

  for (const rule of CATEGORY_RULES) {
    for (const keyword of rule.keywords) {
      if (normalized.includes(keyword)) {
        return rule.category
      }
    }
  }
  return DEFAULT_CATEGORY
}
