'use client';

import type { LeaderboardProps } from '@/types';

export default function Leaderboard({ entries, loading, compact = false }: LeaderboardProps) {
  if (loading) {
    return (
      <div id="leaderboard" className="w-full">
        <div className="space-y-2">
          {Array.from({ length: compact ? 5 : 10 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 px-4 py-3 rounded-xl bg-bg-elevated/50 animate-pulse">
              <div className="w-8 h-8 rounded-full bg-bg-surface" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3 w-24 bg-bg-surface rounded" />
              </div>
              <div className="h-4 w-12 bg-bg-surface rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!entries || entries.length === 0) {
    return (
      <div id="leaderboard" className="w-full text-center py-12">
        <div className="text-4xl mb-3">🏆</div>
        <p className="text-text-muted text-sm">No scores yet. Be the first!</p>
      </div>
    );
  }

  const displayEntries = compact ? entries.slice(0, 5) : entries;

  const getRankStyle = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-gold/10 to-transparent border-gold/20';
    if (rank === 2) return 'bg-gradient-to-r from-silver/10 to-transparent border-silver/20';
    if (rank === 3) return 'bg-gradient-to-r from-bronze/10 to-transparent border-bronze/20';
    return 'bg-bg-elevated/30 border-border/50';
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-gold bg-gold/20 border-gold/30';
    if (rank === 2) return 'text-silver bg-silver/20 border-silver/30';
    if (rank === 3) return 'text-bronze bg-bronze/20 border-bronze/30';
    return 'text-text-dim bg-bg-surface border-transparent';
  };

  return (
    <div id="leaderboard" className="w-full">
      {!compact && (
        <div className="flex items-center gap-4 px-4 py-2 text-[10px] uppercase tracking-wider text-text-dim border-b border-border/50 mb-1">
          <div className="w-8 text-center">Rank</div>
          <div className="flex-1">Player</div>
          <div className="w-16 text-right">Score</div>
          <div className="w-14 text-right hidden sm:block">Chars</div>
          <div className="w-20 text-right hidden md:block">Date</div>
        </div>
      )}
      <div className="space-y-1">
        {displayEntries.map((entry) => (
          <div key={`${entry.userId}-${entry.rank}`} className={`flex items-center gap-4 px-4 py-2.5 rounded-xl border transition-colors hover:bg-white/[0.02] ${getRankStyle(entry.rank)}`}>
            <div className={`w-8 h-8 rounded-full border flex items-center justify-center flex-shrink-0 ${getRankColor(entry.rank)}`}>
              <span className="text-sm font-bold">{entry.rank}</span>
            </div>
            <div className="flex-1 flex items-center gap-3 min-w-0">
              {entry.userImage ? (
                <img src={entry.userImage} alt={entry.userName} className="w-7 h-7 rounded-full border border-border" />
              ) : (
                <div className="w-7 h-7 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent text-xs font-bold">{entry.userName[0]?.toUpperCase() || '?'}</span>
                </div>
              )}
              <span className="text-sm font-medium text-text-primary truncate">{entry.userName}</span>
            </div>
            <div className="w-16 text-right">
              <span className={`text-sm font-bold ${entry.rank <= 3 ? 'text-accent' : 'text-text-primary'}`}>{entry.score.toLocaleString()}</span>
            </div>
            {!compact && (
              <div className="w-14 text-right hidden sm:block">
                <span className="text-xs text-text-muted">{entry.chars}</span>
              </div>
            )}
            {!compact && (
              <div className="w-20 text-right hidden md:block">
                <span className="text-xs text-text-dim">{new Date(entry.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
