import useRecipeStore from '../../stores/recipeStore'

export default function RecipeCard({ recipe }) {
  const { activeRecipeId, setActiveRecipe, deleteRecipe } = useRecipeStore()
  const isActive = activeRecipeId === recipe.id
  const ingredientCount = recipe.ingredients.filter(i => !i.isGroupHeader).length

  return (
    <div
      onClick={() => setActiveRecipe(recipe.id)}
      className={`
        p-4 rounded-lg border cursor-pointer transition-all
        ${isActive
          ? 'border-indigo-500 bg-indigo-50 shadow-sm'
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
        }
      `}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && setActiveRecipe(recipe.id)}
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="font-medium text-gray-900 truncate">{recipe.title}</h3>
          <p className="text-sm text-gray-500 mt-1">
            {ingredientCount} ingredients &middot; {recipe.originalServings} servings
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            deleteRecipe(recipe.id)
          }}
          className="ml-2 text-gray-300 hover:text-red-500 transition-colors text-lg leading-none"
          aria-label={`Delete ${recipe.title}`}
        >
          &times;
        </button>
      </div>
    </div>
  )
}
