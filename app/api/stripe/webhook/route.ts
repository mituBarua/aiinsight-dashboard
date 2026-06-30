import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { supabase } from '@/lib/supabase'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: Request) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (error) {
    console.error('Webhook signature verification failed:', error)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  // Payment success হলে
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const email = session.customer_email

    if (email) {
      await supabase
        .from('users')
        .update({ subscription_status: 'active' })
        .eq('email', email)
    }
  }

  // Subscription cancel হলে
  if (event.type === 'customer.subscription.deleted') {
    const subscription = event.data.object as Stripe.Subscription
    const customer = await stripe.customers.retrieve(subscription.customer as string)
    
    if ('email' in customer && customer.email) {
      await supabase
        .from('users')
        .update({ subscription_status: 'free' })
        .eq('email', customer.email)
    }
  }

  return NextResponse.json({ received: true })
}