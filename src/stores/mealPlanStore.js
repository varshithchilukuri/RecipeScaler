import { create } from 'zustand'
import { persist } from 'zustand/middleware'

function getMondayOfCurrentWeek() {
  const now = new Date()
  const day = now.getDay()
  const diff = now.getDate() - day + (day === 0 ? -6 : 1)
  const monday = new Date(now.setDate(diff))
  return monday.toISOString().split('T')[0]
}

const useMealPlanStore = create(
  persist(
    (set, get) => ({
      currentWeekStart: getMondayOfCurrentWeek(),
      entries: [],

      addEntry: (entry) => set((state) => ({
        entries: [...state.entries, entry],
      })),

      removeEntry: (id) => set((state) => ({
        entries: state.entries.filter(e => e.id !== id),
      })),

      moveEntry: (id, newDay, newMealType) => set((state) => ({
        entries: state.entries.map(e =>
          e.id === id ? { ...e, dayOfWeek: newDay, mealType: newMealType } : e
        ),
      })),

      getEntriesForDay: (dayOfWeek) => {
        return get().entries.filter(e => e.dayOfWeek === dayOfWeek)
      },

      getEntriesForDayAndMeal: (dayOfWeek, mealType) => {
        return get().entries.filter(
          e => e.dayOfWeek === dayOfWeek && e.mealType === mealType
        )
      },

      clearWeek: () => set({ entries: [] }),
    }),
    { name: 'recipe-scaler-mealplan' }
  )
)

export default useMealPlanStore
