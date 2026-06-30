import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    const { data, error } = await supabase
      .from('users')
      .select('subscription_status')
      .eq('email', email)
      .single()

    if (error || !data) {
      return NextResponse.json({ subscription_status: 'free' })
    }

    return NextResponse.json({ subscription_status: data.subscription_status })

  } catch {
    return NextResponse.json({ subscription_status: 'free' })
  }
}