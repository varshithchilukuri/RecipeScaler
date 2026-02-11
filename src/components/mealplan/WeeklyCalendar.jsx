import { useState } from 'react'
import { DndContext, closestCenter, DragOverlay, PointerSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core'
import useMealPlanStore from '../../stores/mealPlanStore'
import useRecipeStore from '../../stores/recipeStore'
import DayColumn from './DayColumn'
import RecipePicker from './RecipePicker'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const MEALS = ['breakfast', 'lunch', 'dinner', 'snack']

export default function WeeklyCalendar() {
  const { entries, moveEntry, clearWeek } = useMealPlanStore()
  const recipes = useRecipeStore(s => s.recipes)
  const [showPicker, setShowPicker] = useState(false)
  const [pickerTarget, setPickerTarget] = useState(null) // { dayOfWeek, mealType }
  const [activeId, setActiveId] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
  )

  const handleDragStart = (event) => {
    setActiveId(event.active.id)
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    setActiveId(null)
    if (!over) return

    const overId = over.id.toString()
    if (overId.startsWith('slot-')) {
      const parts = overId.split('-')
      const dayOfWeek = parseInt(parts[1])
      const mealType = parts[2]
      moveEntry(active.id, dayOfWeek, mealType)
    }
  }

  const openPicker = (dayOfWeek, mealType) => {
    setPickerTarget({ dayOfWeek, mealType })
    setShowPicker(true)
  }

  const activeEntry = activeId ? entries.find(e => e.id === activeId) : null
  const activeRecipe = activeEntry ? recipes.find(r => r.id === activeEntry.recipeId) : null

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Weekly Meal Plan</h2>
        {entries.length > 0 && (
          <button
            onClick={clearWeek}
            className="text-xs text-red-500 hover:text-red-700"
          >
            Clear week
          </button>
        )}
      </div>

      {recipes.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <p className="text-4xl mb-3">&#128197;</p>
          <p className="text-gray-500 text-sm">Save some recipes first to start meal planning.</p>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="overflow-x-auto">
            <div className="grid grid-cols-7 gap-2 min-w-[700px]">
              {DAYS.map((day, dayIndex) => (
                <DayColumn
                  key={day}
                  day={day}
                  dayIndex={dayIndex}
                  meals={MEALS}
                  entries={entries.filter(e => e.dayOfWeek === dayIndex)}
                  recipes={recipes}
                  onAddMeal={openPicker}
                />
              ))}
            </div>
          </div>

          <DragOverlay>
            {activeRecipe && (
              <div className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-medium shadow-lg">
                {activeRecipe.title}
              </div>
            )}
          </DragOverlay>
        </DndContext>
      )}

      {showPicker && (
        <RecipePicker
          target={pickerTarget}
          onClose={() => setShowPicker(false)}
        />
      )}
    </div>
  )
}
