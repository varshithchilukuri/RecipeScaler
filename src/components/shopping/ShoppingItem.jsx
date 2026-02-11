import useShoppingListStore from '../../stores/shoppingListStore'
import { formatQuantity } from '../../utils/fractions'

export default function ShoppingItem({ item }) {
  const toggleItem = useShoppingListStore(s => s.toggleItem)

  return (
    <label
      className={`
        flex items-center gap-3 px-4 py-2 text-sm cursor-pointer hover:bg-gray-50 transition-colors
        ${item.checked ? 'opacity-50' : ''}
      `}
    >
      <input
        type="checkbox"
        checked={item.checked}
        onChange={() => toggleItem(item.id)}
        className="accent-indigo-600"
      />
      <span className={`flex-1 ${item.checked ? 'line-through text-gray-400' : 'text-gray-800'}`}>
        {item.quantity !== null && (
          <span className="font-medium">{formatQuantity(item.quantity)} </span>
        )}
        {item.unitDisplay && <span className="text-gray-500">{item.unitDisplay} </span>}
        {item.name}
      </span>
    </label>
  )
}
