'use client'

import {
  BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'

interface WeeklyData {
  day: string
  customers: number
}

export default function WeeklyChart({ data }: { data: WeeklyData[] }) {
  return (
    <div className="bg-white dark:bg-[#1A1D2B] border border-gray-100 dark:border-gray-800 rounded-xl p-5">
      <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Weekly traffic</h3>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 11, fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              border: '0.5px solid #E5E7EB',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Bar dataKey="customers" fill="#534AB7" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}