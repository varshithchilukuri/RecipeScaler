import useRecipeStore from '../../stores/recipeStore'
import { scaleAllIngredients } from '../../lib/scaler'
import { formatQuantity, formatRange } from '../../utils/fractions'
import { estimateRecipeNutrition } from '../../lib/nutritionLookup'

export default function PrintView() {
  const recipes = useRecipeStore(s => s.recipes)
  const recipe = useRecipeStore(s => s.getActiveRecipe())

  if (recipes.length === 0) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-4xl mb-3">&#128424;</p>
        <p className="text-gray-500 text-sm">Save a recipe first to use the print view.</p>
      </div>
    )
  }

  if (!recipe) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500 text-sm">Select a recipe from the Recipes tab to print it.</p>
      </div>
    )
  }

  const scaled = scaleAllIngredients(recipe.ingredients, recipe.scaleFactor)
  const nutrition = estimateRecipeNutrition(recipe.ingredients, recipe.scaleFactor)
  const perServing = {
    calories: Math.round(nutrition.totals.calories / recipe.currentServings),
    protein: Math.round(nutrition.totals.protein / recipe.currentServings * 10) / 10,
    carbs: Math.round(nutrition.totals.carbs / recipe.currentServings * 10) / 10,
    fat: Math.round(nutrition.totals.fat / recipe.currentServings * 10) / 10,
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => window.print()}
        className="print-hidden mb-4 px-4 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 transition-colors"
      >
        Print Recipe
      </button>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 print:shadow-none print:border-0">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">{recipe.title}</h1>
        <p className="text-sm text-gray-500 mb-6">
          {recipe.currentServings} servings
          {recipe.scaleFactor !== 1 && ` (scaled ${recipe.scaleFactor.toFixed(1)}x from ${recipe.originalServings})`}
        </p>

        <h2 className="text-lg font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-1">Ingredients</h2>
        <ul className="space-y-1 mb-6">
          {scaled.map((ing) => (
            <li key={ing.id} className={ing.isGroupHeader ? 'font-semibold text-gray-700 mt-3' : 'text-sm text-gray-700'}>
              {ing.isGroupHeader ? (
                ing.name || ing.originalText
              ) : (
                <>
                  {ing.scaledQuantity !== null && (
                    <span className="font-medium">
                      {ing.scaledQuantity2 !== null
                        ? formatRange(ing.scaledQuantity, ing.scaledQuantity2)
                        : formatQuantity(ing.scaledQuantity)
                      }{' '}
                    </span>
                  )}
                  {ing.unitDisplay && `${ing.unitDisplay} `}
                  {ing.name}
                </>
              )}
            </li>
          ))}
        </ul>

        {recipe.instructions && (
          <>
            <h2 className="text-lg font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-1">Instructions</h2>
            <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed mb-6">
              {recipe.instructions}
            </p>
          </>
        )}

        {nutrition.estimatedCount > 0 && (
          <>
            <h2 className="text-lg font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-1">
              Nutrition (per serving)
            </h2>
            <div className="text-sm text-gray-700 flex gap-6">
              <span>{perServing.calories} cal</span>
              <span>{perServing.protein}g protein</span>
              <span>{perServing.carbs}g carbs</span>
              <span>{perServing.fat}g fat</span>
            </div>
            {nutrition.isPartial && (
              <p className="text-xs text-gray-400 mt-1 italic">
                Estimate based on {nutrition.estimatedCount} of {nutrition.totalIngredients} ingredients
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
}
