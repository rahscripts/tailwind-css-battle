# TailwindDuel ⚔️

A daily CSS challenge game where you match target designs using only Tailwind CSS classes. Like CSSBattle, but for Tailwind.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8)

## 🎮 What is TailwindDuel?

Every day, a new design challenge appears. Your job is to recreate the target using **only Tailwind CSS utility classes** — as few characters as possible. Your design is compared pixel-by-pixel against the target, and your score is calculated based on accuracy and character count.

**Score formula:** `score = accuracy × 10,000 − characters × 10`

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4
- **Database:** MongoDB with Mongoose
- **Auth:** NextAuth.js (GitHub, Google, Twitter)
- **Scoring:** pixelmatch + html2canvas
- **Deployment:** Vercel-ready

## 🚀 Local Setup

### Prerequisites
- Node.js 18+
- MongoDB instance (local or Atlas)

### Steps

1. **Clone the repo**
   ```bash
   git clone https://github.com/your-username/tailwind-duel.git
   cd tailwind-duel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your `.env.local`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/tailwindduel
   NEXTAUTH_SECRET=your-secret-here
   NEXTAUTH_URL=http://localhost:3000
   GITHUB_CLIENT_ID=
   GITHUB_CLIENT_SECRET=
   GOOGLE_CLIENT_ID=
   GOOGLE_CLIENT_SECRET=
   TWITTER_CLIENT_ID=
   TWITTER_CLIENT_SECRET=
   ```

4. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## 🌱 Seeding a Challenge

The app auto-seeds today's challenge on first visit. The seed data is in `src/lib/seedChallenge.ts`.

To add custom challenges, insert directly into MongoDB:

```js
db.challenges.insertOne({
  date: new Date("2024-01-15"),
  difficulty: "medium",
  targetHTML: '<div class="...">...</div>',
  allowedHTML: "description of allowed HTML",
  parScore: 750,
  createdAt: new Date()
})
```

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── play/page.tsx               # Main game
│   ├── leaderboard/page.tsx        # Global leaderboard
│   ├── challenges/page.tsx         # Past challenges grid
│   ├── share/[id]/page.tsx         # Share score page
│   ├── layout.tsx                  # Root layout
│   └── api/
│       ├── auth/[...nextauth]/     # NextAuth endpoints
│       ├── challenges/today/       # Today's challenge
│       ├── scores/                 # Score submission
│       ├── leaderboard/[id]/       # Leaderboard data
│       └── share/[id]/             # Share data
├── components/
│   ├── NavBar.tsx
│   ├── Editor.tsx
│   ├── TargetPanel.tsx
│   ├── ScoreBar.tsx
│   ├── Leaderboard.tsx
│   └── ShareCard.tsx
├── lib/
│   ├── mongodb.ts                  # DB connection
│   ├── scoring.ts                  # Score calculation
│   └── seedChallenge.ts            # Seed data
├── models/
│   ├── Challenge.ts
│   ├── Score.ts
│   └── User.ts
└── types/
    └── index.ts                    # TypeScript interfaces
```

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## 📄 License

MIT License — see [LICENSE](./LICENSE) for details.
