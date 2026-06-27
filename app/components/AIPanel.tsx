'use client'

import { useState,useEffect } from 'react'

const initialMessages = [
  {
    role: 'assistant',
    text: 'Hi! I\'ve analyzed your coffee shop data. Here are my top insights.',
  },
  {
    role: 'assistant',
    text: 'Morning rush (7–9am) accounts for 42% of daily revenue. Weakest period is 2–4pm — consider a happy hour promotion.',
  },
  {
    role: 'assistant',
    text: 'Repeat rate dropped 1.2%. I recommend launching a loyalty stamp card to reverse this trend.',
  },
]

const quickPills = ['Improve revenue', 'Cut costs', 'More customers']

export default function AIPanel({ business, insights }: { 
  business: string
  insights: string[] 
}) {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (insights.length > 0) {
      setMessages(insights.map((text) => ({ role: 'assistant', text })))
    } else {
      setMessages([{ role: 'assistant', text: 'Hi! Ask me anything about your business.' }])
    }
  }, [insights])
  const sendMessage = async (text: string) => {
    if (!text.trim()) return

    const userMessage = { role: 'user', text }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, business }),
      })

      const data = await res.json()
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: data.reply },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Sorry, something went wrong. Try again.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
   <div className="w-72 bg-white dark:bg-[#0F1117] border-l border-gray-100 dark:border-gray-800 flex flex-col h-screen sticky top-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
        <span className="text-[#534AB7]">✦</span>
        <span className="text-sm font-medium text-gray-900 dark:text-white flex-1">
          AI assistant
        </span>
        <span className="text-xs bg-[#EEEDFE] text-[#3C3489] px-2 py-0.5 rounded-full">
          Cohere
        </span>
      </div>

    
     {/* Messages */}
<div className="flex-1 p-3 overflow-auto flex flex-col gap-2 h-0 min-h-0">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`text-xs leading-relaxed px-3 py-2 rounded-xl max-w-[92%] ${
              msg.role === 'assistant'
                ? 'bg-gray-50 border border-gray-100 text-gray-700 self-start rounded-tl-none'
                : 'bg-[#EEEDFE] text-[#3C3489] self-end rounded-tr-none'
            }`}
          >
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="text-xs text-gray-400 bg-gray-50 border border-gray-100 px-3 py-2 rounded-xl rounded-tl-none self-start">
            Thinking...
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="p-3 border-t border-gray-100">
        {/* Quick pills */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {quickPills.map((pill) => (
            <button
              key={pill}
              onClick={() => sendMessage(pill)}
              className="text-xs px-2.5 py-1 border border-gray-200 rounded-full text-gray-500 hover:border-[#7F77DD] hover:text-[#534AB7] transition-colors"
            >
              {pill}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
            placeholder="Ask about your business..."
            className="flex-1 text-xs border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 outline-none focus:border-[#7F77DD] text-gray-700 dark:text-gray-300 bg-white dark:bg-[#1A1D2B] placeholder-gray-400 dark:placeholder-gray-600"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={loading}
            className="bg-[#534AB7] text-white px-3 py-2 rounded-lg text-xs disabled:opacity-50"
          >
            ↑
          </button>
        </div>
      </div>
    </div>
  )
}