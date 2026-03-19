# AlatauPulse

AlatauPulse is a smart city incident reporting app for Alatau city, Kazakhstan. It ships as a single Next.js 14 repo with:

- A resident-facing map flow for one-tap utility incident reporting
- A city admin dashboard with live incident stats, hotspot summaries, and AI daily reports
- Supabase-ready persistence with a local mock fallback for development
- Optional Anthropic and Telegram integrations behind environment variables

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Supabase (PostgreSQL)
- Leaflet + React Leaflet
- Anthropic Claude API
- Telegram Bot API
- Vercel deployment target

## Install and run

```bash
npm install
npm run dev
```

The app reads configuration from [`.env.local`](/C:/Users/Sayan/Desktop/AlatauPulse/.env.local). The scaffold template requested for setup is [`.env.example`](/C:/Users/Sayan/Desktop/AlatauPulse/.env.example).

## Environment variables

- `NEXT_PUBLIC_CITY_NAME`
- `NEXT_PUBLIC_CITY_CENTER_LAT`
- `NEXT_PUBLIC_CITY_CENTER_LNG`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ANTHROPIC_API_KEY`
- `ANTHROPIC_MODEL`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

If the Supabase, Anthropic, or Telegram keys are missing, the app stays operational in fallback mode:

- Incidents are served from in-memory sample data
- New resident reports are accepted into a mock queue
- Daily reports are generated locally instead of calling Anthropic
- Telegram fanout is skipped

## Key routes

- `/` resident reporting surface
- `/dashboard` city admin dashboard
- `/api/incidents` list/create incidents
- `/api/reports/daily` generate daily report payload

## Supabase

The starter schema lives in [supabase/migrations/0001_init.sql](/C:/Users/Sayan/Desktop/AlatauPulse/supabase/migrations/0001_init.sql). It creates:

- `public.incidents`
- `public.daily_reports`

## Current baseline

- Resident map interaction with category, severity, and contact capture
- Admin dashboard with metrics, category pressure, hotspots, and incident stream
- Anthropic wrapper with local fallback JSON generation
- Telegram notification hook for new incidents
- Production build verified with `npm run build`
