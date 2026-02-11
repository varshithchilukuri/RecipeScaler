import { useState } from 'react'
import { parseRecipeText } from '../../lib/parser'
import { formatQuantity } from '../../utils/fractions'
import { generateId } from '../../utils/id'
import useRecipeStore from '../../stores/recipeStore'
import useUiStore from '../../stores/uiStore'

export default function RecipeInput() {
  const [rawText, setRawText] = useState('')
  const [title, setTitle] = useState('')
  const [servings, setServings] = useState(4)
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')

  const addRecipe = useRecipeStore(s => s.addRecipe)
  const setShowAddRecipe = useUiStore(s => s.setShowAddRecipe)

  const handleParse = () => {
    setError('')
    if (!rawText.trim()) {
      setError('Please paste a recipe first.')
      return
    }
    const result = parseRecipeText(rawText)
    if (result.ingredients.length === 0) {
      setError('Could not find any ingredients. Try pasting just the ingredient list.')
      return
    }
    if (result.title && !title) {
      setTitle(result.title)
    }
    setPreview(result)
  }

  const handleSave = () => {
    addRecipe({
      id: generateId(),
      title: title || 'Untitled Recipe',
      rawText,
      ingredients: preview.ingredients,
      instructions: preview.instructions,
      originalServings: servings,
      currentServings: servings,
      scaleFactor: 1.0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })
    setShowAddRecipe(false)
    setRawText('')
    setTitle('')
    setServings(4)
    setPreview(null)
  }

  const handleCancel = () => {
    setShowAddRecipe(false)
    setRawText('')
    setTitle('')
    setServings(4)
    setPreview(null)
    setError('')
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Add New Recipe</h2>
        <button
          onClick={handleCancel}
          className="text-gray-400 hover:text-gray-600 text-xl leading-none"
          aria-label="Cancel"
        >
          &times;
        </button>
      </div>

      {!preview ? (
        <>
          <div className="space-y-4">
            <div>
              <label htmlFor="recipe-title" className="block text-sm font-medium text-gray-700 mb-1">
                Recipe Title
              </label>
              <input
                id="recipe-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Chocolate Chip Cookies"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="recipe-servings" className="block text-sm font-medium text-gray-700 mb-1">
                Original Servings
              </label>
              <input
                id="recipe-servings"
                type="number"
                min={1}
                max={100}
                value={servings}
                onChange={(e) => setServings(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-24 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="recipe-text" className="block text-sm font-medium text-gray-700 mb-1">
                Paste Recipe
              </label>
              <textarea
                id="recipe-text"
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder={`Paste your recipe here...\n\nExample:\n2 cups all-purpose flour\n1 tsp baking soda\n1/2 tsp salt\n1 cup butter, softened\n3/4 cup sugar\n2 large eggs`}
                rows={12}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}

            <button
              onClick={handleParse}
              className="w-full py-2.5 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 transition-colors"
            >
              Parse Ingredients
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="space-y-4">
            <div>
              <label htmlFor="preview-title" className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input
                id="preview-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Parsed Ingredients ({preview.ingredients.filter(i => !i.isGroupHeader).length} found)
              </h3>
              <div className="border border-gray-200 rounded-md divide-y divide-gray-100">
                {preview.ingredients.map((ing) => (
                  <div
                    key={ing.id}
                    className={`px-3 py-2 text-sm ${ing.isGroupHeader ? 'bg-gray-50 font-semibold text-gray-700' : ''}`}
                  >
                    {ing.isGroupHeader ? (
                      ing.name
                    ) : (
                      <div className="flex gap-2">
                        <span className="font-medium text-indigo-600 min-w-[4rem]">
                          {formatQuantity(ing.quantity)} {ing.unitDisplay}
                        </span>
                        <span className="text-gray-800">{ing.name}</span>
                        <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                          {ing.category}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {preview.instructions && (
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-1">Instructions</h3>
                <p className="text-sm text-gray-600 whitespace-pre-line bg-gray-50 rounded-md p-3 max-h-32 overflow-y-auto">
                  {preview.instructions}
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setPreview(null)}
                className="flex-1 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-50 transition-colors"
              >
                Back to Edit
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-2.5 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 transition-colors"
              >
                Save Recipe
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
