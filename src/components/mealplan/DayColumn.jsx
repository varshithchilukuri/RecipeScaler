import { useDroppable } from '@dnd-kit/core'
import MealSlot from './MealSlot'

export default function DayColumn({ day, dayIndex, meals, entries, recipes, onAddMeal }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-2 py-2 text-center">
        <span className="text-sm font-semibold text-gray-700">{day}</span>
      </div>
      <div className="divide-y divide-gray-100">
        {meals.map(meal => {
          const mealEntries = entries.filter(e => e.mealType === meal)
          return (
            <DroppableSlot
              key={meal}
              dayIndex={dayIndex}
              meal={meal}
              entries={mealEntries}
              recipes={recipes}
              onAdd={() => onAddMeal(dayIndex, meal)}
            />
          )
        })}
      </div>
    </div>
  )
}

function DroppableSlot({ dayIndex, meal, entries, recipes, onAdd }) {
  const { setNodeRef, isOver } = useDroppable({
    id: `slot-${dayIndex}-${meal}`,
  })

  return (
    <div
      ref={setNodeRef}
      className={`
        p-2 min-h-[60px] transition-colors
        ${isOver ? 'bg-indigo-50' : ''}
      `}
    >
      <span className="text-[10px] uppercase tracking-wide text-gray-400 font-medium">
        {meal}
      </span>
      <div className="mt-1 space-y-1">
        {entries.map(entry => {
          const recipe = recipes.find(r => r.id === entry.recipeId)
          return recipe ? (
            <MealSlot key={entry.id} entry={entry} recipe={recipe} />
          ) : null
        })}
        <button
          onClick={onAdd}
          className="w-full text-center text-xs text-gray-300 hover:text-indigo-500 py-1 rounded hover:bg-indigo-50 transition-colors"
        >
          +
        </button>
      </div>
    </div>
  )
}
