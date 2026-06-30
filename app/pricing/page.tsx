'use client'

import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'

export default function PricingPage() {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')

  useEffect(() => {
    const user = localStorage.getItem('user')
    if (user) {
      setEmail(JSON.parse(user).email)
    }
  }, [])

  const handleUpgrade = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      window.location.href = data.url
    } catch {
      console.error('Failed to start checkout')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#13151E] flex">
      <Sidebar />
      
      <div className="flex-1 p-10 flex flex-col items-center">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
          Upgrade your plan
        </h1>
        <p className="text-sm text-gray-400 mb-10">
          Get unlimited AI-powered business analyses
        </p>

        <div className="grid grid-cols-2 gap-6 max-w-2xl w-full">
          {/* Free plan */}
          <div className="bg-white dark:bg-[#1A1D2B] border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Free</h3>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-4">$0</div>
            <ul className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-300 mb-6">
              <li>✓ 3 AI analyses per month</li>
              <li>✓ Basic charts</li>
              <li>✓ Email support</li>
            </ul>
            <button className="w-full py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-500 dark:text-gray-400" disabled>
              Current plan
            </button>
          </div>

          {/* Pro plan */}
          <div className="bg-white dark:bg-[#1A1D2B] border-2 border-[#534AB7] rounded-2xl p-6 relative">
            <span className="absolute -top-3 left-6 bg-[#534AB7] text-white text-xs px-3 py-1 rounded-full">
              Recommended
            </span>
            <h3 className="text-sm font-medium text-[#534AB7] mb-2">Pro</h3>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              $9<span className="text-sm font-normal text-gray-400">/month</span>
            </div>
            <ul className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-300 mb-6">
              <li>✓ Unlimited AI analyses</li>
              <li>✓ Advanced charts</li>
              <li>✓ Priority support</li>
              <li>✓ Export reports</li>
            </ul>
            <button
              onClick={handleUpgrade}
              disabled={loading}
              className="w-full py-2.5 bg-[#534AB7] text-white rounded-lg text-sm font-medium disabled:opacity-50"
            >
              {loading ? 'Redirecting...' : 'Upgrade to Pro'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}