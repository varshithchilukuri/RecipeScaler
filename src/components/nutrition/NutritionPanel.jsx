import { estimateRecipeNutrition } from '../../lib/nutritionLookup'
import MacroBar from './MacroBar'

export default function NutritionPanel({ recipe }) {
  const nutrition = estimateRecipeNutrition(recipe.ingredients, recipe.scaleFactor)

  if (nutrition.estimatedCount === 0) {
    return (
      <p className="text-xs text-gray-400 italic">
        Nutrition estimates unavailable for these ingredients.
      </p>
    )
  }

  const perServing = {
    calories: Math.round(nutrition.totals.calories / recipe.currentServings),
    protein: Math.round(nutrition.totals.protein / recipe.currentServings * 10) / 10,
    carbs: Math.round(nutrition.totals.carbs / recipe.currentServings * 10) / 10,
    fat: Math.round(nutrition.totals.fat / recipe.currentServings * 10) / 10,
    fiber: Math.round(nutrition.totals.fiber / recipe.currentServings * 10) / 10,
  }

  const totalMacroGrams = perServing.protein + perServing.carbs + perServing.fat

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
        Nutrition (per serving)
      </h3>

      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-2xl font-bold text-gray-900">{perServing.calories}</span>
        <span className="text-sm text-gray-500">calories</span>
      </div>

      <div className="space-y-2">
        <MacroBar label="Protein" value={perServing.protein} unit="g" color="bg-blue-500" total={totalMacroGrams} />
        <MacroBar label="Carbs" value={perServing.carbs} unit="g" color="bg-amber-500" total={totalMacroGrams} />
        <MacroBar label="Fat" value={perServing.fat} unit="g" color="bg-red-400" total={totalMacroGrams} />
        <MacroBar label="Fiber" value={perServing.fiber} unit="g" color="bg-green-500" total={totalMacroGrams} />
      </div>

      {nutrition.isPartial && (
        <p className="text-xs text-gray-400 mt-3 italic">
          Estimate based on {nutrition.estimatedCount} of {nutrition.totalIngredients} ingredients
        </p>
      )}
    </div>
  )
}
