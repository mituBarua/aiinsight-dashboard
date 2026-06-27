'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const examples = [
  'Coffee shop',
  'Restaurant',
  'E-commerce store',
  'Freelance agency',
  'Retail store',
  'Gym / fitness',
]

export default function OnboardingPage() {
  const router = useRouter()
  const [business, setBusiness] = useState('')
  const [loading, setLoading] = useState(false)

const handleContinue = async () => {
  if (!business.trim()) return
  setLoading(true)

  // Business type localStorage এ save করো
  localStorage.setItem('business_type', business)

  router.push('/dashboard')
}

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-8 py-5 border-b border-gray-100">
        <div className="font-semibold text-gray-900">
          <span className="text-[#534AB7]">AI</span>Insight
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-1.5 rounded-full bg-[#534AB7]"></div>
          <div className="w-6 h-1.5 rounded-full bg-[#534AB7]"></div>
          <div className="w-6 h-1.5 rounded-full bg-gray-200"></div>
          <span className="text-xs text-gray-400 ml-2">Step 2 of 3</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6 px-8 text-center">
        <div className="w-14 h-14 bg-[#EEEDFE] rounded-2xl flex items-center justify-center text-2xl">
          🏪
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">
            What type of business do you run?
          </h1>
          <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
            Tell us your business type and AI will generate a personalized dashboard with relevant metrics and insights.
          </p>
        </div>

        <div className="w-full max-w-md flex flex-col gap-4">
          <input
            type="text"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder="e.g. Coffee shop, Restaurant, E-commerce..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-center outline-none focus:border-[#7F77DD]"
          />

          <div className="flex flex-wrap gap-2 justify-center">
            {examples.map((ex) => (
              <button
                key={ex}
                onClick={() => setBusiness(ex)}
                className="px-3 py-1.5 text-xs border border-gray-200 rounded-full text-gray-500 hover:border-[#7F77DD] hover:text-[#534AB7] transition-colors"
              >
                {ex}
              </button>
            ))}
          </div>

          <button
            onClick={handleContinue}
            disabled={!business.trim() || loading}
            className="w-full bg-[#534AB7] text-white py-3 rounded-xl text-sm font-medium disabled:opacity-40"
          >
            {loading ? 'Generating dashboard...' : 'Generate my dashboard →'}
          </button>
        </div>
      </div>
    </div>
  )
}