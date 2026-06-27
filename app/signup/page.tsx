'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function SignupPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    const data = await res.json()

    if (!res.ok) {
      setError(data.error || 'Something went wrong')
      setLoading(false)
      return
    }

localStorage.setItem('user', JSON.stringify({ 
  name: `${form.firstName} ${form.lastName}`,
  email: form.email 
}))


    router.push('/onboarding')
  }

  return (
    <div className="min-h-screen grid grid-cols-2">
      {/* Left — dark panel */}
      <div className="bg-[#0F1117] p-10 flex flex-col justify-between">
        <div className="text-white font-semibold text-lg">
          <span className="text-[#7F77DD]">AI</span>Insight
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-white text-2xl font-semibold leading-snug">
              Start analyzing your business with AI today
            </h2>
            <p className="text-gray-500 text-sm mt-3 leading-relaxed">
              Join 18,400+ small business owners making smarter decisions.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {[
              { icon: '⏱', label: 'Setup time', value: 'Under 2 minutes' },
              { icon: '💳', label: 'Free plan', value: 'No credit card required' },
              { icon: '🛡', label: 'Security', value: 'SOC 2 compliant' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/8 rounded-xl px-4 py-3 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-[#7F77DD]/15 flex items-center justify-center text-sm">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-gray-500 text-xs">{stat.label}</div>
                  <div className="text-white text-sm font-medium">{stat.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-gray-700 text-xs">© 2026 AIInsight. All rights reserved.</div>
      </div>

      {/* Right — form */}
      <div className="bg-white flex items-center justify-center p-10">
        <div className="w-full max-w-sm">
          <h1 className="text-xl font-semibold text-gray-900 mb-1">Create your account</h1>
          <p className="text-sm text-gray-500 mb-6">
            Already have an account?{' '}
            <Link href="/login" className="text-[#534AB7]">Sign in</Link>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">First name</label>
                <input
                  type="text"
                  required
                  placeholder="Sara"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#7F77DD]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Last name</label>
                <input
                  type="text"
                  required
                  placeholder="Ahmed"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#7F77DD]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Email address</label>
              <input
                type="email"
                required
                placeholder="sara@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#7F77DD]"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="Min. 8 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#7F77DD]"
              />
            </div>

            {error && (
              <p className="text-red-500 text-xs">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#534AB7] text-white py-2.5 rounded-lg text-sm font-medium disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Create account — it\'s free'}
            </button>
          </form>

          <p className="text-xs text-gray-400 text-center mt-4">
            By signing up you agree to our Terms and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  )
}