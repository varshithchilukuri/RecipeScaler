import useUiStore from '../../stores/uiStore'

export default function Header() {
  const { unitSystem, toggleUnitSystem } = useUiStore()

  return (
    <header className="bg-white border-b border-gray-200 print-hidden">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">&#127859;</span>
          <h1 className="text-xl font-bold text-gray-900">Recipe Scaler</h1>
        </div>
        <button
          onClick={toggleUnitSystem}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 hover:bg-gray-200 transition-colors"
          aria-label={`Switch to ${unitSystem === 'imperial' ? 'metric' : 'imperial'} units`}
        >
          <span className={unitSystem === 'imperial' ? 'font-bold text-indigo-600' : 'text-gray-500'}>
            US
          </span>
          <span className="text-gray-400">/</span>
          <span className={unitSystem === 'metric' ? 'font-bold text-indigo-600' : 'text-gray-500'}>
            Metric
          </span>
        </button>
      </div>
    </header>
  )
}
