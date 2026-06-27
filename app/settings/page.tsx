'use client'

import { useState,useEffect } from 'react'
import Sidebar from '../components/Sidebar'

export default function SettingsPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  
  
  const [business, setBusiness] = useState(
    typeof window !== 'undefined' ? localStorage.getItem('business_type') || '' : ''
  )
  const [notifications, setNotifications] = useState(true)
  const [saved, setSaved] = useState(false)

 useEffect(() => {
    const user = localStorage.getItem('user')
    if (user) {
      const parsed = JSON.parse(user)
      setName(parsed.name || '')
      setEmail(parsed.email || '')
    }
    const biz = localStorage.getItem('business_type')
    if (biz) setBusiness(biz)
  }, [])

  const handleSave = () => {
    localStorage.setItem('business_type', business)
    localStorage.setItem('user', JSON.stringify({ name, email }))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <div className="flex-1 p-8 max-w-2xl">
        <h1 className="text-lg font-semibold text-gray-900 mb-1">Settings</h1>
        <p className="text-sm text-gray-400 mb-8">Manage your account and preferences</p>

        {/* Profile */}
        <div className="bg-white border border-gray-100 rounded-xl p-6 mb-4">
          <h2 className="text-sm font-medium text-gray-900 mb-4 pb-3 border-b border-gray-100">
            Personal information
          </h2>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Full name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#7F77DD]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Email address</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#7F77DD]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Business type</label>
              <input
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#7F77DD]"
              />
            </div>
            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-[#534AB7] text-white text-sm rounded-lg"
              >
                {saved ? '✓ Saved!' : 'Save changes'}
              </button>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white border border-gray-100 rounded-xl p-6 mb-4">
          <h2 className="text-sm font-medium text-gray-900 mb-4 pb-3 border-b border-gray-100">
            Preferences
          </h2>
          <div className="flex items-center justify-between py-2">
            <div>
              <div className="text-sm text-gray-700">Email notifications</div>
              <div className="text-xs text-gray-400 mt-0.5">Receive weekly AI reports</div>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-10 h-6 rounded-full transition-colors relative ${
                notifications ? 'bg-[#534AB7]' : 'bg-gray-200'
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                notifications ? 'right-1' : 'left-1'
              }`} />
            </button>
          </div>
        </div>

        {/* Danger zone */}
        <div className="bg-white border border-red-100 rounded-xl p-6">
          <h2 className="text-sm font-medium text-red-500 mb-4 pb-3 border-b border-red-50">
            Danger zone
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-700">Delete account</div>
              <div className="text-xs text-gray-400 mt-0.5">
                Permanently delete your account and all data
              </div>
            </div>
            <button className="px-4 py-2 border border-red-200 text-red-500 text-sm rounded-lg hover:bg-red-50 transition-colors">
              Delete account
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}