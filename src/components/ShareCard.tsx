'use client';

import Link from 'next/link';
import type { ShareCardProps } from '@/types';

export default function ShareCard({ data, loading }: ShareCardProps) {
  if (loading || !data) {
    return (
      <div id="share-card" className="max-w-md mx-auto p-8 rounded-2xl glass-bright animate-pulse">
        <div className="h-6 w-40 bg-bg-surface rounded mb-4" />
        <div className="h-16 w-24 bg-bg-surface rounded mb-4 mx-auto" />
        <div className="h-4 w-32 bg-bg-surface rounded mb-2 mx-auto" />
      </div>
    );
  }

  const { score, user, challenge, challengeNumber } = data;
  const shareText = `I scored ${score.score} on TailwindDuel challenge #${challengeNumber} — can you beat me? tailwindduel.com/share/${score._id}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  return (
    <div id="share-card" className="max-w-md mx-auto">
      <div className="p-8 rounded-2xl glass-bright text-center relative overflow-hidden">
        {/* Glow decoration */}
        <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-accent/5 blur-3xl" />

        <div className="relative z-10">
          {/* User */}
          <div className="flex items-center justify-center gap-3 mb-6">
            {user.image ? (
              <img src={user.image} alt={user.name} className="w-12 h-12 rounded-full border-2 border-accent/30" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-accent/20 border-2 border-accent/30 flex items-center justify-center">
                <span className="text-accent text-lg font-bold">{user.name[0]?.toUpperCase()}</span>
              </div>
            )}
            <div className="text-left">
              <p className="text-text-primary font-semibold">{user.name}</p>
              <p className="text-text-dim text-xs">Challenge #{challengeNumber}</p>
            </div>
          </div>

          {/* Score */}
          <div className="mb-6">
            <p className="text-6xl font-black text-gradient mb-1">{score.score}</p>
            <p className="text-text-muted text-sm">points scored</p>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mb-8">
            <div>
              <p className="text-lg font-bold text-text-primary">{(score.accuracy * 100).toFixed(1)}%</p>
              <p className="text-[10px] text-text-dim uppercase tracking-wider">Accuracy</p>
            </div>
            <div className="w-px h-8 bg-border" />
            <div>
              <p className="text-lg font-bold text-text-primary">{score.chars}</p>
              <p className="text-[10px] text-text-dim uppercase tracking-wider">Characters</p>
            </div>
            <div className="w-px h-8 bg-border" />
            <div>
              <p className="text-lg font-bold text-text-primary capitalize">{challenge.difficulty}</p>
              <p className="text-[10px] text-text-dim uppercase tracking-wider">Difficulty</p>
            </div>
          </div>

          {/* CTA */}
          <Link href="/play" id="share-play-btn" className="inline-block w-full px-6 py-3 rounded-xl bg-accent text-bg-primary font-semibold text-sm hover:bg-accent/90 transition-all glow-accent-sm mb-3">
            Can you beat me?
          </Link>

          {/* Twitter share */}
          <a href={twitterUrl} target="_blank" rel="noopener noreferrer" id="share-twitter-btn" className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl bg-bg-elevated text-text-primary font-medium text-sm border border-border hover:border-accent/30 transition-all">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            Share on X
          </a>
        </div>
      </div>
    </div>
  );
}
