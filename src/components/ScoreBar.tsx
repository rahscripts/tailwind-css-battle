'use client';

import { formatAccuracy, getScoreLabel } from '@/lib/scoring';
import type { ScoreBarProps } from '@/types';

export default function ScoreBar({
  accuracy,
  chars,
  score,
  onSubmit,
  isSubmitting = false,
  isAuthenticated = false,
}: ScoreBarProps) {
  const label = getScoreLabel(score);

  return (
    <div
      id="score-bar"
      className="flex items-center justify-between px-4 py-3 border-t border-border bg-bg-surface"
    >
      {/* Stats */}
      <div className="flex items-center gap-6">
        {/* Accuracy */}
        <div className="flex flex-col">
          <span className="text-[10px] text-text-dim uppercase tracking-wider">
            Accuracy
          </span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="w-16 h-1.5 rounded-full bg-bg-elevated overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${accuracy * 100}%`,
                  background:
                    accuracy > 0.8
                      ? 'var(--color-success)'
                      : accuracy > 0.5
                      ? 'var(--color-warning)'
                      : 'var(--color-danger)',
                }}
              />
            </div>
            <span className="text-sm font-bold text-text-primary">
              {formatAccuracy(accuracy)}
            </span>
          </div>
        </div>

        {/* Chars */}
        <div className="flex flex-col">
          <span className="text-[10px] text-text-dim uppercase tracking-wider">
            Characters
          </span>
          <span className="text-sm font-bold text-text-primary mt-0.5">
            {chars}
          </span>
        </div>

        {/* Score */}
        <div className="flex flex-col">
          <span className="text-[10px] text-text-dim uppercase tracking-wider">
            Score
          </span>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-sm font-bold text-accent">{score}</span>
            <span className="text-[10px] text-text-dim">{label}</span>
          </div>
        </div>
      </div>

      {/* Submit */}
      <div>
        {isAuthenticated ? (
          <button
            id="submit-score-btn"
            onClick={onSubmit}
            disabled={isSubmitting || score === 0}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
              isSubmitting || score === 0
                ? 'bg-bg-elevated text-text-dim cursor-not-allowed'
                : 'bg-accent text-bg-primary hover:bg-accent/90 glow-accent-sm active:scale-95'
            }`}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                  <circle
                    cx="12" cy="12" r="10"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="31.4 31.4"
                    strokeLinecap="round"
                  />
                </svg>
                Saving...
              </span>
            ) : (
              'Submit Score'
            )}
          </button>
        ) : (
          <button
            id="login-to-save-btn"
            onClick={() => {
              // Trigger sign-in
              window.location.href = '/api/auth/signin';
            }}
            className="px-5 py-2 rounded-lg text-sm font-medium bg-bg-elevated text-text-muted border border-border hover:border-accent/30 hover:text-accent transition-all duration-200"
          >
            Login to save score
          </button>
        )}
      </div>
    </div>
  );
}
