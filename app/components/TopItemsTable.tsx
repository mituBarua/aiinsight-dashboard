interface TopItem {
  name: string
  sales: number
  revenue: string
  margin: string
}

export default function TopItemsTable({ data }: { data: TopItem[] }) {
  return (
    <div className="bg-white dark:bg-[#1A1D2B] border border-gray-100 dark:border-gray-800 rounded-xl p-5">
      <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Top items</h3>
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100 dark:border-gray-800">
            <th className="text-left text-xs text-gray-400 dark:text-gray-500 font-medium pb-2">Item</th>
            <th className="text-right text-xs text-gray-400 dark:text-gray-500 font-medium pb-2">Sales</th>
            <th className="text-right text-xs text-gray-400 dark:text-gray-500 font-medium pb-2">Revenue</th>
            <th className="text-right text-xs text-gray-400 dark:text-gray-500 font-medium pb-2">Margin</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, i) => (
            <tr key={item.name} className="border-b border-gray-50 last:border-none">
              <td className="py-2.5 text-xs text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <span className="text-gray-300 text-xs w-4">{i + 1}</span>
                {item.name}
              </td>
              <td className="py-2.5 text-xs text-gray-500 dark:text-gray-400 text-right">{item.sales}</td>
              <td className="py-2.5 text-xs text-gray-700 dark:text-gray-200 font-medium text-right">{item.revenue}</td>
              <td className="py-2.5 text-right">
                <span className="text-xs bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded-full">
                  {item.margin}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}