import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useUiStore = create(
  persist(
    (set) => ({
      activeTab: 'recipes',
      unitSystem: 'imperial',
      showAddRecipe: false,

      setActiveTab: (tab) => set({ activeTab: tab }),

      toggleUnitSystem: () => set((state) => ({
        unitSystem: state.unitSystem === 'imperial' ? 'metric' : 'imperial',
      })),

      setShowAddRecipe: (show) => set({ showAddRecipe: show }),
    }),
    {
      name: 'recipe-scaler-ui',
      partialize: (state) => ({ unitSystem: state.unitSystem }),
    }
  )
)

export default useUiStore
