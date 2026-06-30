import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
export async function POST(request: Request) {
  try {
   const { business, email } = await request.json() 
   const { data: user } = await supabase
      .from('users')
      .select('subscription_status, analysis_count, last_analysis_date')
      .eq('email', email)
      .single()

    const today = new Date().toISOString().split('T')[0]
    const isNewDay = user?.last_analysis_date !== today
    const currentCount = isNewDay ? 0 : (user?.analysis_count || 0)

    if (user?.subscription_status !== 'active' && currentCount >= 3) {
      return NextResponse.json(
        { error: 'limit_reached', message: 'Daily limit reached. Upgrade to Pro for unlimited analyses.' },
        { status: 403 }
      )
    }

    await supabase
      .from('users')
      .update({ 
        analysis_count: currentCount + 1, 
        last_analysis_date: today 
      })
      .eq('email', email)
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
            content: `You are a business data generator. Always respond with valid JSON only. No explanation, no markdown, just raw JSON.`,
          },
          {
            role: 'user',
            content: `Generate realistic business analytics data for a ${business}. Return this exact JSON structure:
{
  "metrics": [
    { "label": "Monthly revenue", "value": "$X,XXX", "change": "+X.X%", "trend": "up" },
    { "label": "Daily customers", "value": "XXX", "change": "+X.X%", "trend": "up" },
    { "label": "Avg ticket", "value": "$XX.XX", "change": "+X.X%", "trend": "up" },
    { "label": "Repeat rate", "value": "XX%", "change": "-X.X%", "trend": "down" }
  ],
  "revenue": [
    { "month": "Jan", "revenue": XXXX },
    { "month": "Feb", "revenue": XXXX },
    { "month": "Mar", "revenue": XXXX },
    { "month": "Apr", "revenue": XXXX },
    { "month": "May", "revenue": XXXX },
    { "month": "Jun", "revenue": XXXX },
    { "month": "Jul", "revenue": XXXX },
    { "month": "Aug", "revenue": XXXX }
  ],
  "categories": [
    { "name": "Category 1", "value": XX },
    { "name": "Category 2", "value": XX },
    { "name": "Category 3", "value": XX },
    { "name": "Category 4", "value": XX }
  ],
  "insights": [
    "Insight 1 about the business",
    "Insight 2 about the business",
    "Insight 3 about the business"
  ],
  "weekly": [
  { "day": "Mon", "customers": XXX },
  { "day": "Tue", "customers": XXX },
  { "day": "Wed", "customers": XXX },
  { "day": "Thu", "customers": XXX },
  { "day": "Fri", "customers": XXX },
  { "day": "Sat", "customers": XXX },
  { "day": "Sun", "customers": XXX }
],
  "topItems": [
  { "name": "Item name", "sales": XXX, "revenue": "$X,XXX", "margin": "XX%" },
  { "name": "Item name", "sales": XXX, "revenue": "$X,XXX", "margin": "XX%" },
  { "name": "Item name", "sales": XXX, "revenue": "$X,XXX", "margin": "XX%" },
  { "name": "Item name", "sales": XXX, "revenue": "$X,XXX", "margin": "XX%" },
  { "name": "Item name", "sales": XXX, "revenue": "$X,XXX", "margin": "XX%" }
]
}`,
          },
        ],
      }),
    })

    const data = await res.json()
    const text = data.message.content[0].text
    const cleaned = text.replace(/```json|```/g, '').trim()
    const parsed = JSON.parse(cleaned)

    return NextResponse.json(parsed)

  } catch (error) {
    console.error('Analyze error:', error)
    return NextResponse.json({ error: 'Failed to analyze' }, { status: 500 })
  }
}