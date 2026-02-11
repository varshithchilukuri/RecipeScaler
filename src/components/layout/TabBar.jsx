import useUiStore from '../../stores/uiStore'

const TABS = [
  { id: 'recipes', label: 'Recipes', icon: '&#128214;' },
  { id: 'mealplan', label: 'Meal Plan', icon: '&#128197;' },
  { id: 'shopping', label: 'Shopping', icon: '&#128722;' },
  { id: 'print', label: 'Print', icon: '&#128424;' },
]

export default function TabBar() {
  const { activeTab, setActiveTab } = useUiStore()

  return (
    <nav className="bg-white border-b border-gray-200 print-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex gap-0 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors
                ${activeTab === tab.id
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
              aria-selected={activeTab === tab.id}
              role="tab"
            >
              <span dangerouslySetInnerHTML={{ __html: tab.icon }} />{' '}
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
