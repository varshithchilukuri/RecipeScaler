import { useDraggable } from '@dnd-kit/core'
import useMealPlanStore from '../../stores/mealPlanStore'

export default function MealSlot({ entry, recipe }) {
  const removeEntry = useMealPlanStore(s => s.removeEntry)

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: entry.id,
  })

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        flex items-center gap-1 px-2 py-1 rounded text-xs bg-indigo-100 text-indigo-700 group cursor-grab
        ${isDragging ? 'opacity-50' : ''}
      `}
    >
      <span className="truncate flex-1 font-medium">{recipe.title}</span>
      <button
        onClick={(e) => {
          e.stopPropagation()
          removeEntry(entry.id)
        }}
        className="opacity-0 group-hover:opacity-100 text-indigo-400 hover:text-red-500 transition-opacity"
        aria-label={`Remove ${recipe.title}`}
      >
        &times;
      </button>
    </div>
  )
}
