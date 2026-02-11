import useRecipeStore from '../../stores/recipeStore'
import useMealPlanStore from '../../stores/mealPlanStore'
import { generateId } from '../../utils/id'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function RecipePicker({ target, onClose }) {
  const recipes = useRecipeStore(s => s.recipes)
  const addEntry = useMealPlanStore(s => s.addEntry)

  const handlePick = (recipeId) => {
    addEntry({
      id: generateId(),
      recipeId,
      dayOfWeek: target.dayOfWeek,
      mealType: target.mealType,
      servings: recipes.find(r => r.id === recipeId)?.currentServings || 4,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-white rounded-lg shadow-xl border border-gray-200 w-full max-w-sm mx-4 max-h-[80vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Add Recipe</h3>
            <p className="text-xs text-gray-500">
              {DAYS[target.dayOfWeek]} &middot; {target.mealType}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl leading-none"
            aria-label="Close"
          >
            &times;
          </button>
        </div>
        <div className="overflow-y-auto max-h-[60vh]">
          {recipes.length === 0 ? (
            <p className="p-4 text-sm text-gray-500 text-center">No saved recipes.</p>
          ) : (
            recipes.map(recipe => (
              <button
                key={recipe.id}
                onClick={() => handlePick(recipe.id)}
                className="w-full px-4 py-3 text-left hover:bg-indigo-50 transition-colors border-b border-gray-50 last:border-0"
              >
                <span className="text-sm font-medium text-gray-800">{recipe.title}</span>
                <span className="text-xs text-gray-400 ml-2">
                  {recipe.ingredients.filter(i => !i.isGroupHeader).length} ingredients
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
