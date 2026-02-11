import useRecipeStore from '../../stores/recipeStore'
import ScaleControls from './ScaleControls'
import IngredientLine from './IngredientLine'
import NutritionPanel from '../nutrition/NutritionPanel'

export default function RecipeDetail() {
  const recipe = useRecipeStore(s => s.getActiveRecipe())

  if (!recipe) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-4xl mb-3">&#128072;</p>
        <p className="text-gray-500 text-sm">Select a recipe to view details and scale ingredients.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-1">{recipe.title}</h2>
        <p className="text-sm text-gray-500 mb-4">
          Originally {recipe.originalServings} servings
        </p>
        <ScaleControls recipe={recipe} />
      </div>

      {/* Ingredients */}
      <div>
        <h3 className="px-6 pt-4 pb-2 text-sm font-semibold text-gray-700 uppercase tracking-wide">
          Ingredients
        </h3>
        <div className="px-3">
          {recipe.ingredients.map((ing) => (
            <IngredientLine
              key={ing.id}
              ingredient={ing}
              scaleFactor={recipe.scaleFactor}
            />
          ))}
        </div>
      </div>

      {/* Nutrition */}
      <div className="px-6 py-4 border-t border-gray-100">
        <NutritionPanel recipe={recipe} />
      </div>

      {/* Instructions */}
      {recipe.instructions && (
        <div className="px-6 py-4 border-t border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
            Instructions
          </h3>
          <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
            {recipe.instructions}
          </p>
        </div>
      )}
    </div>
  )
}
