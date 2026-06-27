'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const COLORS = ['#534AB7', '#1D9E75', '#BA7517', '#D85A30']

interface CategoryData {
  name: string
  value: number
}

export default function CategoryChart({ data }: { data: CategoryData[] }) {
  return (
    <div className="bg-white dark:bg-[#1A1D2B] border border-gray-100 dark:border-gray-800 rounded-xl p-5">
      <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Sales by category</h3>
      <ResponsiveContainer width="100%" height={120}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={35}
            outerRadius={55}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => [`${value}%`, '']}
            contentStyle={{
              border: '0.5px solid #E5E7EB',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-col gap-2 mt-2">
        {data.map((item, i) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: COLORS[i % COLORS.length] }}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400">{item.name}</span>
            </div>
            <span className="text-xs font-medium text-gray-700 dark:text-gray-200">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}