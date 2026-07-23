# Project Bulk

A premium, mobile-first PWA to help naturally skinny men gain muscle mass at home
through structured bodyweight workouts, nutrition tracking, progress tracking, and
Mission Control — a daily guidance command center.

Dark graphite background, white typography, light-grey secondary text. Indigo is
the brand color for navigation, buttons, and "in progress" states; emerald marks
completed goals; amber flags incomplete daily targets; crimson is reserved for
warnings like a broken streak. Built in the spirit of Linear, Stripe Dashboard,
Raycast, Notion, and Apple Fitness — a personal operating system, not a fitness
tracker.

## Tech stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Zustand (with `persist` middleware) for state — everything is saved to
  `localStorage`, no backend or account required
- Recharts for progress charts
- Framer Motion for completion animations, ring pulses, and micro-interactions
- No authentication, no server, no external API calls — works fully offline once loaded

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. On first load you'll be taken through a short
onboarding flow (name, stats, goal) that calculates your daily calorie and macro
targets.

To build for production:

```bash
npm run build
npm run start
```

## Installing as an app (PWA)

Open the site on your phone in Chrome (Android) or Safari (iPhone) and use
"Add to Home Screen." It launches full-screen with no browser chrome, using the
manifest.json and icon already included in public/.

## What's included

- Dashboard — calorie/protein/weight progress rings (indigo while in progress,
  emerald when a target is hit, amber for calories still remaining), workout
  streak, current training phase, next scheduled workout, and quick actions
- Workouts — Lower Body / Upper Body tabs, all 13 exercises as expandable
  accordion cards (instructions, common mistakes, sets/reps/rest, progression tips,
  and a "Watch Proper Form" YouTube search link), tap-to-complete session tracking
  with an emerald success state, and an editable weekly schedule
- Nutrition — a searchable food database (24 staple foods incl. Indian staples
  like roti, dal, rajma, paneer), quantity picker with live macro preview, and a
  running daily log against calculated calorie/protein/carb/fat targets
- Progress — a body composition summary (start/current/target weight, change
  since day 1), a single consistency badge (rules-based, not a day grid), a
  milestone badge row, and weight/chest/arm/thigh trend charts with actionable
  empty states ("Log now" instead of a dead end) over a 7/30-day range
- Mission Control — replaces the old AI Coach. A rules-based (no external AI
  calls) daily command center: Today's Mission checklist, a Focus Area with
  personalized food recommendations, Weekly Objectives with progress bars, and a
  Progress Summary of workout/protein/calorie compliance — all computed live from
  your actual logs

## Data & privacy

All data (profile, food logs, weight/measurement history, workout sessions,
schedule) is stored entirely in the browser's localStorage under the key
project-bulk-storage. Nothing is sent to a server. Clearing site data or browser
storage will reset the app.

## Project structure

```
app/            Route pages (dashboard, workouts, nutrition, progress, mission-control, onboarding)
components/     Shared UI (Ring, StatCard, BottomNav, modals, charts, accordion)
lib/            Types, exercise/food data, calculations, zustand store, mission control logic
public/         PWA manifest + icon
```
