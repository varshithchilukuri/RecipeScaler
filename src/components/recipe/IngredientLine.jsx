import { formatQuantity, formatRange } from '../../utils/fractions'
import { convertUnit, getUnitSystem } from '../../lib/converter'
import useUiStore from '../../stores/uiStore'

export default function IngredientLine({ ingredient, scaleFactor }) {
  const unitSystem = useUiStore(s => s.unitSystem)

  if (ingredient.isGroupHeader) {
    return (
      <div className="px-3 py-2 bg-gray-50 font-semibold text-sm text-gray-700 border-b border-gray-100">
        {ingredient.name || ingredient.originalText}
      </div>
    )
  }

  const scaledQty = ingredient.quantity ? ingredient.quantity * scaleFactor : null
  const scaledQty2 = ingredient.quantity2 ? ingredient.quantity2 * scaleFactor : null

  // Check if conversion is needed
  const currentUnitSystem = ingredient.unit ? getUnitSystem(ingredient.unit) : null
  const needsConversion = currentUnitSystem && currentUnitSystem !== unitSystem && ingredient.unit

  let displayQty = scaledQty
  let displayQty2 = scaledQty2
  let displayUnit = ingredient.unitDisplay

  if (needsConversion && scaledQty !== null) {
    const converted = convertUnit(scaledQty, ingredient.unit, unitSystem, ingredient.name)
    displayQty = converted.quantity
    displayUnit = converted.display

    if (scaledQty2 !== null) {
      const converted2 = convertUnit(scaledQty2, ingredient.unit, unitSystem, ingredient.name)
      displayQty2 = converted2.quantity
    }
  }

  const qtyText = displayQty2 !== null
    ? formatRange(displayQty, displayQty2)
    : formatQuantity(displayQty)

  return (
    <div className="px-3 py-2 flex items-baseline gap-2 text-sm border-b border-gray-50 hover:bg-gray-50 transition-colors">
      <span className="font-medium text-indigo-600 min-w-[5rem] text-right tabular-nums">
        {qtyText}
      </span>
      <span className="text-gray-500 min-w-[3rem]">{displayUnit}</span>
      <span className="text-gray-800">{ingredient.name}</span>
      {needsConversion && (
        <span className="ml-auto text-xs text-gray-400">
          was {formatQuantity(scaledQty)} {ingredient.unitDisplay}
        </span>
      )}
    </div>
  )
}
