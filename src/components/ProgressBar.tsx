interface Props {
  value: number   // 0–100
  color?: 'blue' | 'green' | 'purple' | 'orange'
  showLabel?: boolean
  height?: 'sm' | 'md'
}

const colorMap = {
  blue:   'bg-blue-500',
  green:  'bg-green-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
}

export default function ProgressBar({
  value,
  color = 'blue',
  showLabel = false,
  height = 'md',
}: Props) {
  const pct = Math.min(100, Math.max(0, value))
  const h = height === 'sm' ? 'h-1.5' : 'h-2.5'

  return (
    <div className="w-full">
      <div className={`w-full bg-gray-200 rounded-full ${h} overflow-hidden`}>
        <div
          className={`${h} rounded-full transition-all duration-500 ${colorMap[color]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <p className="text-xs text-gray-500 mt-1 text-right">{pct}%</p>
      )}
    </div>
  )
}
