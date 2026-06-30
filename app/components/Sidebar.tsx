'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

export default function Sidebar() {
  const [subscriptionStatus, setSubscriptionStatus] = useState('free')
  const { theme, setTheme } = useTheme()
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)
const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const saved = localStorage.getItem('user')
    if (saved) setUser(JSON.parse(saved))
  }, [])
useEffect(() => {
  setMounted(true)
}, [])

useEffect(() => {
  const saved = localStorage.getItem('user')
  if (saved) {
    const parsedUser = JSON.parse(saved)
    setUser(parsedUser)
    
   
    fetch('/api/user/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: parsedUser.email }),
    })
      .then(res => res.json())
      .then(data => setSubscriptionStatus(data.subscription_status || 'free'))
  }
}, [])
  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    localStorage.removeItem('business_type')
    localStorage.removeItem('user')
    localStorage.removeItem('dashboard_data')
    router.push('/login')
  }

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return (
    <div className="w-48 min-h-screen bg-white dark:bg-[#0F1117] border-r border-gray-100 dark:border-gray-800 flex flex-col">

      {/* Brand */}
      <div className="px-4 py-5 border-b border-gray-100 dark:border-gray-800">
        <span className="font-semibold text-gray-900 dark:text-white">
          <span className="text-[#534AB7]">AI</span>Insight
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2 flex flex-col gap-0.5 mt-2">
        {[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Analytics', href: '/analytics' },
          { label: 'Reports', href: '/reports' },
          { label: 'History', href: '/history' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'Settings', href: '/settings' },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
              pathname === item.href
                ? 'bg-[#EEEDFE] dark:bg-[#534AB7]/20 text-[#3C3489] dark:text-[#AFA9EC] font-medium'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* User + Theme + Logout */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-800">
        {/* User */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-full bg-[#EEEDFE] dark:bg-[#534AB7]/20 flex items-center justify-center text-xs font-medium text-[#3C3489] dark:text-[#AFA9EC]">
            {initials}
          </div>
          <div>
            <div className="text-xs font-medium text-gray-800 dark:text-gray-200">
              {user?.name || 'Loading...'}
            </div>
           <div className="text-xs text-gray-400">
  {subscriptionStatus === 'active' ? '✨ Pro plan' : 'Free plan'}
</div>
          </div>
        </div>

      {mounted && (
  <button
   onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    className="w-full flex items-center justify-between text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 py-1 mb-2 transition-colors"
  >
    <span>{theme === 'dark' ? '🌙 Dark mode' : '☀️ Light mode'}</span>
    <div className={`w-8 h-4 rounded-full transition-colors relative ${
      theme === 'dark' ? 'bg-[#534AB7]' : 'bg-gray-200'
    }`}>
      <div className={`w-3 h-3 rounded-full bg-white absolute top-0.5 transition-all ${
        theme === 'dark' ? 'right-0.5' : 'left-0.5'
      }`} />
    </div>
  </button>
)}
        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full text-xs text-gray-400 hover:text-red-500 text-left transition-colors py-1"
        >
          → Sign out
        </button>
      </div>

    </div>
  )
}