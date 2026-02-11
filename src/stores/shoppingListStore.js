import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { generateId } from '../utils/id'
import { categorizeIngredient } from '../lib/categorizer'

const useShoppingListStore = create(
  persist(
    (set, get) => ({
      items: [],
      selectedRecipeIds: [],

      generateFromRecipes: (recipes) => {
        const merged = new Map()

        for (const recipe of recipes) {
          for (const ing of recipe.ingredients) {
            if (ing.isGroupHeader) continue

            const key = `${ing.name.toLowerCase().trim()}|${ing.unit || 'none'}`
            const scaledQty = ing.quantity ? ing.quantity * recipe.scaleFactor : null

            if (merged.has(key)) {
              const existing = merged.get(key)
              if (scaledQty !== null && existing.quantity !== null) {
                existing.quantity += scaledQty
              }
              existing.recipeIds.push(recipe.id)
            } else {
              merged.set(key, {
                id: generateId(),
                name: ing.name,
                quantity: scaledQty,
                unit: ing.unit,
                unitDisplay: ing.unitDisplay,
                category: ing.category || categorizeIngredient(ing.name),
                checked: false,
                recipeIds: [recipe.id],
              })
            }
          }
        }

        set({
          items: Array.from(merged.values()),
          selectedRecipeIds: recipes.map(r => r.id),
        })
      },

      toggleItem: (id) => set((state) => ({
        items: state.items.map(item =>
          item.id === id ? { ...item, checked: !item.checked } : item
        ),
      })),

      clearChecked: () => set((state) => ({
        items: state.items.filter(item => !item.checked),
      })),

      clearAll: () => set({ items: [], selectedRecipeIds: [] }),
    }),
    { name: 'recipe-scaler-shopping' }
  )
)

export default useShoppingListStore
