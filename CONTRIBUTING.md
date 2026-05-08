# Contributing to TailwindDuel

Thanks for your interest in contributing! Here's how to get started.

## 🍴 Fork & Clone

1. Fork this repository on GitHub
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/tailwind-duel.git
   cd tailwind-duel
   ```
3. Add the upstream remote:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/tailwind-duel.git
   ```

## 🏃 Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```

3. Fill in at minimum `MONGODB_URI` in `.env.local`. Auth providers are optional for development.

4. Start the dev server:
   ```bash
   npm run dev
   ```

## 🎯 Adding a New Challenge

Challenges are stored in MongoDB. To add one:

1. Connect to your MongoDB instance
2. Insert a new challenge document:

```js
db.challenges.insertOne({
  date: new Date("2024-02-01"),       // Must be unique per day
  difficulty: "medium",                // "easy" | "medium" | "hard"
  targetHTML: '<div class="w-48 h-32 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center"><span class="text-white text-2xl font-bold">Hi</span></div>',
  allowedHTML: "one div with one span inside",
  parScore: 650,
  createdAt: new Date()
})
```

**Guidelines for challenges:**
- Target HTML must only use Tailwind CSS classes
- Keep the HTML structure simple (1-3 elements)
- Set `parScore` to what an efficient solution would score
- Test the target HTML renders correctly with Tailwind CDN

## 📝 Commit Message Format

We use **Conventional Commits**:

```
type(scope): description

feat(editor): add syntax highlighting for classes
fix(scoring): correct pixel comparison on retina displays
chore: update dependencies
docs: improve README setup instructions
style(navbar): adjust mobile breakpoint spacing
refactor(api): extract validation middleware
test(scoring): add unit tests for calculateScore
```

**Types:** `feat`, `fix`, `chore`, `docs`, `style`, `refactor`, `test`, `perf`

**Scopes:** `editor`, `scoring`, `navbar`, `api`, `leaderboard`, `auth`, `share`, `play`

## 🔀 Pull Request Guidelines

1. **Create a feature branch:**
   ```bash
   git checkout -b feat/my-feature
   ```

2. **Keep PRs focused** — one feature or fix per PR

3. **Write descriptive PR titles** using conventional commit format

4. **Include in your PR description:**
   - What changed and why
   - Screenshots for UI changes
   - How to test the changes

5. **Ensure your code:**
   - Passes `npm run build` without errors
   - Follows existing code style and patterns
   - Has proper TypeScript types (no `any` where avoidable)
   - Uses components from `src/components/` and types from `src/types/`

6. **Sync with upstream before submitting:**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

## 🐛 Reporting Issues

When filing an issue, include:
- Steps to reproduce
- Expected vs actual behavior
- Browser and OS information
- Screenshots if applicable

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.
