'use client'

import { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import MetricCards from '../components/MetricCards'
import RevenueChart from '../components/RevenueChart'
import CategoryChart from '../components/CategoryChart'
import AIPanel from '../components/AIPanel'
import WeeklyChart from '../components/WeeklyChart'
import TopItemsTable from '../components/TopItemsTable'
import Skeleton from '../components/Skeleton'
import { useRouter } from 'next/navigation'
interface DashboardData {
  metrics: {
    label: string
    value: string
    change: string
    trend: 'up' | 'down'
  }[]
  revenue: {
    month: string
    revenue: number
  }[]
  categories: {
    name: string
    value: number
  }[]
  insights: string[]
  weekly: {
    day: string
    customers: number
  }[]
  topItems: {
  name: string
  sales: number
  revenue: string
  margin: string
}[]
}

export default function DashboardPage() {
  

  const [business, setBusiness] = useState('Coffee shop')
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

const router = useRouter()
const fetchData = async (biz: string) => {
  setLoading(true)
  try {
    const user = localStorage.getItem('user')
    const email = user ? JSON.parse(user).email : ''

    const res = await fetch('/api/ai/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ business: biz, email }),
    })

    if (res.status === 403) {
      const errorData = await res.json()
      alert(errorData.message)
      window.location.href = '/pricing'
      return
    }

    const json = await res.json()
    setData(json)
    localStorage.setItem('dashboard_data', JSON.stringify(json))
  } catch {
    console.error('Failed to fetch data')
  } finally {
    setLoading(false)
  }
}

 useEffect(() => {
  const saved = localStorage.getItem('business_type')
  if (saved) setBusiness(saved)
  
  
  const cachedData = localStorage.getItem('dashboard_data')
  if (cachedData) {
    setData(JSON.parse(cachedData))
    setLoading(false)
    return  
  }
  
  fetchData(saved || 'Coffee shop')
}, [])
  


  return (
   <div className="min-h-screen bg-gray-50 dark:bg-[#13151E] flex">
      <Sidebar />
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 p-6 overflow-auto">

          {/* Top bar */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-base font-semibold text-gray-900">
                {business} overview
              </h1>
              <p className="text-xs text-gray-400 mt-0.5">
                AI analysis · Updated just now
              </p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg text-gray-500">
                Last 8 months
              </button>
            <button
  onClick={() => {
    localStorage.removeItem('dashboard_data')
    router.push('/onboarding')
  }}
  className="px-3 py-1.5 text-xs bg-[#534AB7] text-white rounded-lg"
>
  New analysis
</button>
            </div>
          </div>

          {/* Loading state */}
          
          {loading ?  ( <Skeleton />
          ) : data ? (
            <>
              <MetricCards metrics={data.metrics} />
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="col-span-2">
                  <RevenueChart data={data.revenue} />
                </div>
                <div>
                  <CategoryChart data={data.categories} />
                </div>
              </div>
             <div className="grid grid-cols-2 gap-4 mt-4">
  <WeeklyChart data={data.weekly} />
  <TopItemsTable data={data.topItems} />
</div>
            </>
          ) : null}

        </div>

        <AIPanel business={business} insights={data?.insights || []} />
      </div>
    </div>
  )
}