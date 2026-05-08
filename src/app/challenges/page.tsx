import Link from 'next/link';
import type { DifficultyLevel } from '@/types';

interface ChallengeCard {
  number: number;
  date: string;
  difficulty: DifficultyLevel;
  locked: boolean;
  bestScore?: number;
}

// Generate mock challenge cards for display
function generateChallenges(): ChallengeCard[] {
  const today = new Date();
  const challenges: ChallengeCard[] = [];

  for (let i = 0; i < 12; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    const difficulties: DifficultyLevel[] = ['easy', 'medium', 'hard'];

    challenges.push({
      number: 30 - i,
      date: date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      difficulty: difficulties[i % 3],
      locked: i > 7,
      bestScore: i === 0 ? undefined : i <= 7 ? Math.floor(Math.random() * 5000 + 3000) : undefined,
    });
  }

  return challenges;
}

const difficultyStyle: Record<DifficultyLevel, string> = {
  easy: 'text-success bg-success/10 border-success/20',
  medium: 'text-warning bg-warning/10 border-warning/20',
  hard: 'text-danger bg-danger/10 border-danger/20',
};

export default function ChallengesPage() {
  const challenges = generateChallenges();

  return (
    <div id="challenges-page" className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-black mb-4">
            Past <span className="text-gradient">Challenges</span>
          </h1>
          <p className="text-text-muted max-w-md mx-auto">
            Browse past challenges and try to beat your best score.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {challenges.map((ch) => (
            <div
              key={ch.number}
              className={`group relative rounded-2xl border p-5 transition-all duration-300 ${
                ch.locked
                  ? 'bg-bg-surface/20 border-border/30 opacity-50 cursor-not-allowed'
                  : 'bg-bg-surface/50 border-border hover:border-accent/20 hover:-translate-y-1'
              }`}
            >
              {/* Lock overlay */}
              {ch.locked && (
                <div className="absolute inset-0 rounded-2xl flex items-center justify-center z-10">
                  <svg className="w-8 h-8 text-text-dim" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="5" y="11" width="14" height="10" rx="2" strokeWidth="1.5" />
                    <path d="M8 11V7a4 4 0 1 1 8 0v4" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
              )}

              <div className={ch.locked ? 'blur-[2px]' : ''}>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-text-dim font-medium">#{ch.number}</span>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${difficultyStyle[ch.difficulty]}`}>
                    {ch.difficulty}
                  </span>
                </div>

                {/* Preview placeholder */}
                <div className="w-full h-24 rounded-xl bg-bg-elevated/50 border border-border/30 mb-4 flex items-center justify-center">
                  <div className="w-16 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-accent/20" />
                  </div>
                </div>

                {/* Date */}
                <p className="text-xs text-text-dim mb-3">{ch.date}</p>

                {/* Score + action */}
                <div className="flex items-center justify-between">
                  {ch.bestScore !== undefined ? (
                    <div>
                      <span className="text-[10px] text-text-dim uppercase tracking-wider block">Best</span>
                      <span className="text-sm font-bold text-accent">{ch.bestScore.toLocaleString()}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-text-dim">Not played</span>
                  )}

                  {!ch.locked && (
                    <Link
                      href="/play"
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors"
                    >
                      {ch.bestScore !== undefined ? 'Play Again' : 'Play'}
                    </Link>
                  )}
                </div>
              </div>

              {/* Hover glow */}
              {!ch.locked && (
                <div className="absolute inset-0 rounded-2xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
