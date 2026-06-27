import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { message, business } = await request.json()

    const res = await fetch('https://api.cohere.com/v2/chat', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.COHERE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'command-a-03-2025',
        messages: [
          {
            role: 'system',
            content: `You are an AI business analyst for a ${business}. Give short, specific, actionable advice. Max 2-3 sentences per response.`,
          },
          {
            role: 'user',
            content: message,
          },
        ],
      }),
    })

    const data = await res.json()
   

    const reply = data.message.content[0].text
    return NextResponse.json({ reply })

  } catch (error) {
    console.error('AI chat error:', error)
    return NextResponse.json({ reply: 'Something went wrong' }, { status: 500 })
  }
}