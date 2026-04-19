# VitaCare Clinic

Premium multi-specialty clinic website — React + Vite + Tailwind + Framer Motion.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Structure

- `src/components/` — UI sections (Hero, Services, Doctors, ChatWidget, …)
- `src/data/clinicData.js` — all mock data
- `src/hooks/useScrollReveal.js` — IntersectionObserver fade-up
- `api/chat.js` — Vercel serverless endpoint, OpenRouter/Gemma-ready

## Environment

Copy `.env.example` → `.env` and set `OPENROUTER_API_KEY`.

## Deploy

`vercel deploy` — `vercel.json` handles SPA rewrites + serverless `api/`.
