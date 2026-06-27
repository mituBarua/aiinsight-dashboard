# AIInsight — AI Business Dashboard

I built this because I wanted to see what it would look like if a small business owner could just type "coffee shop" and instantly get a dashboard that actually makes sense for their business — not generic charts, but real AI-generated insights about their specific industry.

## What it does

You sign up, tell it what kind of business you run, and it generates a full analytics dashboard for you. Revenue trends, top-selling items, weekly traffic patterns, category breakdowns — all powered by Cohere AI. There's also a chat panel on the right where you can ask follow-up questions like "how do I improve my repeat rate?" and get business-specific advice.

## Live demo

[aiinsight-dashboard-43lp.vercel.app](https://aiinsight-dashboard-43lp.vercel.app)

Try it with: coffee shop, restaurant, freelance agency, or e-commerce store.

## Built with

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Supabase** — auth + database
- **Cohere AI** — generates all the business data and insights
- **Recharts** — revenue, category, weekly traffic charts

## Features

- Sign up / log in / log out
- Onboarding — enter your business type once, dashboard remembers it
- AI-generated metrics, charts, and recommendations (all specific to your business type)
- AI chat panel — ask anything about your business
- Dark mode
- Protected routes — can't access dashboard without logging in
- Cached data — navigating between pages doesn't re-trigger AI calls

## Running locally

```bash
git clone https://github.com/your-username/ai-insight
cd ai-insight
npm install
```

Create a `.env.local` file:

```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
COHERE_API_KEY=your-cohere-api-key
```

Then:

```bash
npm run dev
```

## What I'd add next

- Real data input (connect your POS or spreadsheet)
- PDF export for AI reports
- Multi-business support
- Mobile responsive layout
