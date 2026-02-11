import useRecipeStore from '../../stores/recipeStore'

export default function ScaleControls({ recipe }) {
  const scaleRecipe = useRecipeStore(s => s.scaleRecipe)

  const handleChange = (newServings) => {
    scaleRecipe(recipe.id, newServings)
  }

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-sm text-gray-600">Servings:</span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => handleChange(recipe.currentServings - 1)}
          disabled={recipe.currentServings <= 1}
          className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Decrease servings"
        >
          &minus;
        </button>
        <input
          type="range"
          min={1}
          max={24}
          value={recipe.currentServings}
          onChange={(e) => handleChange(Number(e.target.value))}
          className="w-28 accent-indigo-600"
          aria-label="Servings slider"
        />
        <button
          onClick={() => handleChange(recipe.currentServings + 1)}
          disabled={recipe.currentServings >= 100}
          className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Increase servings"
        >
          +
        </button>
      </div>
      <span className="font-semibold text-gray-900 tabular-nums">{recipe.currentServings}</span>
      {recipe.scaleFactor !== 1 && (
        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
          {recipe.scaleFactor.toFixed(1)}x
        </span>
      )}
    </div>
  )
}
