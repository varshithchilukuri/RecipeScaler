import { useState } from 'react'
import useShoppingListStore from '../../stores/shoppingListStore'
import useRecipeStore from '../../stores/recipeStore'
import ShoppingCategory from './ShoppingCategory'
import { formatQuantity } from '../../utils/fractions'

const CATEGORY_ORDER = [
  'Produce', 'Meat & Seafood', 'Dairy & Eggs', 'Baking',
  'Pantry', 'Spices & Seasonings', 'Nuts & Seeds', 'Other',
]

export default function ShoppingList() {
  const { items, generateFromRecipes, clearChecked, clearAll } = useShoppingListStore()
  const recipes = useRecipeStore(s => s.recipes)
  const [selectedIds, setSelectedIds] = useState([])

  const toggleRecipe = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const handleGenerate = () => {
    const selected = recipes.filter(r => selectedIds.includes(r.id))
    if (selected.length > 0) {
      generateFromRecipes(selected)
    }
  }

  const selectAll = () => setSelectedIds(recipes.map(r => r.id))
  const selectNone = () => setSelectedIds([])

  // Group items by category
  const grouped = {}
  for (const item of items) {
    const cat = item.category || 'Other'
    if (!grouped[cat]) grouped[cat] = []
    grouped[cat].push(item)
  }

  // Sort categories
  const sortedCategories = CATEGORY_ORDER.filter(cat => grouped[cat])
  const extraCategories = Object.keys(grouped).filter(cat => !CATEGORY_ORDER.includes(cat))
  const allCategories = [...sortedCategories, ...extraCategories]

  const checkedCount = items.filter(i => i.checked).length

  return (
    <div className="max-w-2xl mx-auto">
      {/* Recipe selector */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Generate Shopping List</h2>
        {recipes.length === 0 ? (
          <p className="text-sm text-gray-500">Save some recipes first to generate a shopping list.</p>
        ) : (
          <>
            <div className="flex gap-2 mb-2">
              <button onClick={selectAll} className="text-xs text-indigo-600 hover:text-indigo-800">Select all</button>
              <span className="text-gray-300">|</span>
              <button onClick={selectNone} className="text-xs text-indigo-600 hover:text-indigo-800">Select none</button>
            </div>
            <div className="space-y-1 mb-3 max-h-48 overflow-y-auto">
              {recipes.map(r => (
                <label key={r.id} className="flex items-center gap-2 text-sm cursor-pointer p-1 rounded hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(r.id)}
                    onChange={() => toggleRecipe(r.id)}
                    className="accent-indigo-600"
                  />
                  <span className="text-gray-700">{r.title}</span>
                  <span className="text-xs text-gray-400 ml-auto">
                    {r.currentServings} servings ({r.scaleFactor !== 1 ? `${r.scaleFactor.toFixed(1)}x` : 'original'})
                  </span>
                </label>
              ))}
            </div>
            <button
              onClick={handleGenerate}
              disabled={selectedIds.length === 0}
              className="w-full py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Generate List ({selectedIds.length} recipe{selectedIds.length !== 1 ? 's' : ''})
            </button>
          </>
        )}
      </div>

      {/* Shopping list */}
      {items.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">
              Shopping List
              <span className="text-sm font-normal text-gray-500 ml-2">
                ({items.length} items)
              </span>
            </h3>
            <div className="flex gap-2">
              {checkedCount > 0 && (
                <button
                  onClick={clearChecked}
                  className="text-xs text-red-500 hover:text-red-700"
                >
                  Remove checked ({checkedCount})
                </button>
              )}
              <button
                onClick={clearAll}
                className="text-xs text-gray-400 hover:text-gray-600"
              >
                Clear all
              </button>
            </div>
          </div>

          {allCategories.map(category => (
            <ShoppingCategory
              key={category}
              category={category}
              items={grouped[category]}
            />
          ))}
        </div>
      )}
    </div>
  )
}
