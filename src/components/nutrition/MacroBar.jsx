export default function MacroBar({ label, value, unit, color, total }) {
  const pct = total > 0 ? (value / total) * 100 : 0

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="w-14 text-gray-600">{label}</span>
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${Math.min(pct, 100)}%` }}
        />
      </div>
      <span className="w-16 text-right text-gray-700 tabular-nums">
        {value}{unit}
      </span>
    </div>
  )
}
