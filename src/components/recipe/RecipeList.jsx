import useRecipeStore from '../../stores/recipeStore'
import useUiStore from '../../stores/uiStore'
import RecipeCard from './RecipeCard'

export default function RecipeList() {
  const recipes = useRecipeStore(s => s.recipes)
  const setShowAddRecipe = useUiStore(s => s.setShowAddRecipe)

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          My Recipes
          {recipes.length > 0 && (
            <span className="text-sm font-normal text-gray-500 ml-2">({recipes.length})</span>
          )}
        </h2>
        <button
          onClick={() => setShowAddRecipe(true)}
          className="px-3 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition-colors"
        >
          + Add Recipe
        </button>
      </div>

      {recipes.length === 0 ? (
        <div className="text-center py-12 px-4">
          <p className="text-4xl mb-3">&#127859;</p>
          <p className="text-gray-500 text-sm">No recipes yet.</p>
          <p className="text-gray-400 text-sm mt-1">Click "Add Recipe" to paste and parse your first recipe.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  )
}
