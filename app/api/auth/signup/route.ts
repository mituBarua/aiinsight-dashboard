import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  try {
    const { firstName, lastName, email, password } = await request.json()

    // Validation
    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters' },
        { status: 400 }
      )
    }

    // Check email already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('email')
      .eq('email', email)
      .single()

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already in use' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Save to Supabase
    const { error } = await supabase
      .from('users')
      .insert({
        name: `${firstName} ${lastName}`,
        email,
        password: hashedPassword,
      })

    if (error) {
      return NextResponse.json(
        { error: 'Failed to create account' },
        { status: 500 }
      )
    }

   const response = NextResponse.json({ success: true })

response.cookies.set('user', JSON.stringify({
  name: `${firstName} ${lastName}`,
  email,
}), {
  httpOnly: true,
  maxAge: 60 * 60 * 24 * 7,
})

return response

  } catch {
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}