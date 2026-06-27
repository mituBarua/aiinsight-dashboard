'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await fetch('/api/auth/login', {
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
  localStorage.setItem('user', JSON.stringify(data.user))
    router.push('/dashboard')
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
              Welcome back to your business dashboard
            </h2>
            <p className="text-gray-500 text-sm mt-3 leading-relaxed">
              Your AI analytics are ready. See what changed since your last visit.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {[
              { icon: '📈', label: 'Avg revenue growth', value: '+24% for our users' },
              { icon: '✦', label: 'AI insights generated', value: '2.4M this month' },
              { icon: '👥', label: 'Small businesses', value: '18,400+ using AIInsight' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 flex items-center gap-3"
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

        <div className="text-gray-700 text-xs">© 2025 AIInsight. All rights reserved.</div>
      </div>

      {/* Right — form */}
      <div className="bg-white flex items-center justify-center p-10">
        <div className="w-full max-w-sm">
          <h1 className="text-xl font-semibold text-gray-900 mb-1">
            Sign in to your account
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            Dont have an account?{' '}
            <Link href="/signup" className="text-[#534AB7]">
              Sign up free
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">
                Email address
              </label>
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
              <label className="text-xs font-medium text-gray-600 block mb-1">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#7F77DD]"
              />
              <div className="text-right mt-1">
                <span className="text-xs text-[#534AB7] cursor-pointer">
                  Forgot password?
                </span>
              </div>
            </div>

            {error && <p className="text-red-500 text-xs">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#534AB7] text-white py-2.5 rounded-lg text-sm font-medium disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="text-xs text-gray-400 text-center mt-4">
            By signing in you agree to our Terms and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  )
}