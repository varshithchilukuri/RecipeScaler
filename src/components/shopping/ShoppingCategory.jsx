import { useState } from 'react'
import ShoppingItem from './ShoppingItem'

export default function ShoppingCategory({ category, items }) {
  const [collapsed, setCollapsed] = useState(false)
  const checkedCount = items.filter(i => i.checked).length

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full px-4 py-2.5 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <span className="text-sm font-medium text-gray-700">{category}</span>
        <span className="flex items-center gap-2">
          <span className="text-xs text-gray-400">
            {checkedCount > 0 && `${checkedCount}/`}{items.length}
          </span>
          <span className="text-gray-400 text-xs">{collapsed ? '&#9654;' : '&#9660;'}</span>
        </span>
      </button>
      {!collapsed && (
        <div>
          {items.map(item => (
            <ShoppingItem key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}
