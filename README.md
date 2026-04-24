# IELTS All-in-One Platform

A production-ready IELTS preparation platform with British Council-standard mock testing and AI-powered feedback.

## Features

- **BC Mock Test Engine** — Full IELTS simulation with timer, flagging, anti-cheat
- **AI Writing Lab** — Band score evaluation with detailed feedback
- **AI Speaking Room** — Recording, transcription, pronunciation scoring
- **Practice Question Bank** — 1000+ questions with filters and explanations
- **Learning Path** — Adaptive Band 0 → 8+ progression
- **Analytics Dashboard** — Student, Teacher, and Admin views
- **Gamification** — XP, streaks, leaderboard

## Tech Stack

- Next.js 16 (App Router) + React + TypeScript
- TailwindCSS v4
- Zustand (state management)
- Prisma ORM + PostgreSQL
- API Routes (tests, writing, speaking, analytics)

## Getting Started

```bash
npm install
cp .env.example .env    # Configure your environment variables
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Database Setup

```bash
npx prisma migrate dev --name init
npx prisma generate
```

## Environment Variables

See `.env.example` for all required variables (DATABASE_URL, OPENAI_API_KEY, etc.)
