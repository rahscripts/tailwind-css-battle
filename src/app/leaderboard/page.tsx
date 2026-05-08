'use client';

import { useState, useEffect } from 'react';
import LeaderboardComponent from '@/components/Leaderboard';
import type { LeaderboardEntry, IChallenge } from '@/types';

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [challenge, setChallenge] = useState<IChallenge | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // Get today's challenge first
        const challengeRes = await fetch('/api/challenges/today');
        const challengeData = await challengeRes.json();
        setChallenge(challengeData);

        // Then fetch its leaderboard
        if (challengeData._id) {
          const lbRes = await fetch(`/api/leaderboard/${challengeData._id}`);
          const lbData = await lbRes.json();
          setEntries(Array.isArray(lbData) ? lbData : []);
        }
      } catch (err) {
        console.error('Failed to fetch leaderboard:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div id="leaderboard-page" className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-black mb-4">
            Leader<span className="text-gradient">board</span>
          </h1>
          <p className="text-text-muted max-w-md mx-auto">
            Top players for today&apos;s challenge. Compete for the daily crown.
          </p>
        </div>

        {/* Challenge info */}
        {challenge && (
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="px-4 py-2 rounded-xl glass text-center">
              <span className="text-[10px] text-text-dim uppercase tracking-wider block">Today&apos;s Challenge</span>
              <span className="text-sm font-semibold text-text-primary capitalize">{challenge.difficulty}</span>
            </div>
            <div className="px-4 py-2 rounded-xl glass text-center">
              <span className="text-[10px] text-text-dim uppercase tracking-wider block">Par Score</span>
              <span className="text-sm font-semibold text-accent">{challenge.parScore}</span>
            </div>
            <div className="px-4 py-2 rounded-xl glass text-center">
              <span className="text-[10px] text-text-dim uppercase tracking-wider block">Players</span>
              <span className="text-sm font-semibold text-text-primary">{entries.length}</span>
            </div>
          </div>
        )}

        {/* Leaderboard table */}
        <div className="rounded-2xl border border-border overflow-hidden bg-bg-surface/30 p-4">
          <LeaderboardComponent entries={entries} loading={loading} />
        </div>
      </div>
    </div>
  );
}
