import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useRecipeStore = create(
  persist(
    (set, get) => ({
      recipes: [],
      activeRecipeId: null,

      addRecipe: (recipe) => set((state) => ({
        recipes: [...state.recipes, recipe],
        activeRecipeId: recipe.id,
      })),

      updateRecipe: (id, updates) => set((state) => ({
        recipes: state.recipes.map(r =>
          r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r
        ),
      })),

      deleteRecipe: (id) => set((state) => ({
        recipes: state.recipes.filter(r => r.id !== id),
        activeRecipeId: state.activeRecipeId === id ? null : state.activeRecipeId,
      })),

      setActiveRecipe: (id) => set({ activeRecipeId: id }),

      scaleRecipe: (id, newServings) => set((state) => ({
        recipes: state.recipes.map(r => {
          if (r.id !== id) return r
          const clamped = Math.max(1, Math.min(100, newServings))
          return {
            ...r,
            currentServings: clamped,
            scaleFactor: clamped / r.originalServings,
          }
        }),
      })),

      getActiveRecipe: () => {
        const { recipes, activeRecipeId } = get()
        return recipes.find(r => r.id === activeRecipeId) || null
      },
    }),
    { name: 'recipe-scaler-recipes' }
  )
)

export default useRecipeStore
