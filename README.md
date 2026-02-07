# FinPath — Human-Centered Personal Finance App

FinPath is a portfolio-ready UX case study and a lightweight Next.js + Tailwind UI that demonstrates research-driven product thinking for personal finance. The experience focuses on clear budgeting, weekly check-ins, and behavioral nudges that build confidence without judgment.

## Project Goals

- Showcase a complete human-centered design process (research → insight → design → build).
- Demonstrate a realistic fintech product with clear business value.
- Deliver a responsive app with 3+ screens and mock data.

## UX Case Study Snapshot

**Problem**  
Users struggle to connect daily spending with savings goals, leading to anxiety, inconsistent budgeting, and missed progress.

**Insight**  
People need clarity and momentum—weekly check-ins and safe-to-spend guidance reduce stress more than complex spreadsheets.

**Concept**  
FinPath combines an adaptive budget coach with weekly routines, progress tracking, and personalized insights.

## App Features

- Overview dashboard with stats, check-ins, and goals
- Budget planning by category
- Insights and behavioral nudges
- Settings and notifications

## Tech Stack

- Next.js (App Router)
- Tailwind CSS
- TypeScript

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` — start local dev server
- `npm run build` — production build
- `npm run start` — run production build
- `npm run lint` — lint project

## Folder Structure

```
app/
  layout.tsx
  globals.css
  page.tsx
  budget/page.tsx
  insights/page.tsx
  settings/page.tsx
components/
  TopNav.tsx
  SectionHeader.tsx
  StatCard.tsx
  GoalCard.tsx
data/
  mockData.ts
```

## Testing Phase (Summary)

**Method**  
Remote moderated usability test, 5 participants, 30–40 minutes each.  
Tasks: check safe-to-spend, adjust a category, add a reminder, review insights.

**Findings**
- “Flexible spend” label needed clarification.
- “Adjust plan” CTA felt vague for category edits.
- Settings toggles required brief microcopy.

**Iterations**
- Added one-line definition for flexible spend.
- Renamed CTA to “Adjust category limits.”
- Added helper text in settings.

## Deployment (Vercel)

1. Push to GitHub.
2. Create a new project on Vercel.
3. Import the repo.
4. Deploy with default settings.

## License

This project is for portfolio and educational use.
