interface Metric {
  label: string
  value: string
  change: string
  trend: 'up' | 'down'
}

export default function MetricCards({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="bg-white dark:bg-[#1A1D2B] border border-gray-100 dark:border-gray-800 rounded-xl p-4"
        >
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-3">{metric.label}</div>
          <div className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
            {metric.value}
          </div>
          <div className={`text-xs flex items-center gap-1 ${
            metric.trend === 'up' ? 'text-emerald-600' : 'text-red-500'
          }`}>
            {metric.trend === 'up' ? '↑' : '↓'} {metric.change} vs last month
          </div>
        </div>
      ))}
    </div>
  )
}