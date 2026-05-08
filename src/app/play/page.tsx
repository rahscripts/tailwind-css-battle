'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useSession } from 'next-auth/react';
import Editor from '@/components/Editor';
import TargetPanel from '@/components/TargetPanel';
import ScoreBar from '@/components/ScoreBar';
import { buildPreviewHTML } from '@/lib/seedChallenge';
import { calculateScore } from '@/lib/scoring';
import type { IChallenge } from '@/types';

export default function PlayPage() {
  const { data: session } = useSession();
  const [challenge, setChallenge] = useState<IChallenge | null>(null);
  const [loading, setLoading] = useState(true);
  const [userClasses, setUserClasses] = useState('');
  const [accuracy, setAccuracy] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const previewIframeRef = useRef<HTMLIFrameElement>(null);

  const chars = userClasses.length;
  const score = calculateScore(accuracy, chars);

  // Fetch today's challenge
  useEffect(() => {
    async function fetchChallenge() {
      try {
        const res = await fetch('/api/challenges/today');
        const data = await res.json();
        setChallenge(data);
      } catch (err) {
        console.error('Failed to fetch challenge:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchChallenge();
  }, []);

  // Build preview HTML
  const previewHTML = buildPreviewHTML(userClasses);

  // Simple accuracy estimation based on class matching
  // Real pixelmatch comparison would happen server-side or via canvas
  useEffect(() => {
    if (!challenge || !userClasses.trim()) {
      setAccuracy(0);
      return;
    }

    // Extract classes from target HTML
    const targetClassMatch = challenge.targetHTML.match(/class="([^"]+)"/);
    const targetClasses = targetClassMatch
      ? targetClassMatch[1].split(/\s+/).filter(Boolean)
      : [];

    const userClassList = userClasses.split(/\s+/).filter(Boolean);

    if (targetClasses.length === 0 || userClassList.length === 0) {
      setAccuracy(0);
      return;
    }

    // Calculate how many target classes the user has matched
    const matched = targetClasses.filter((tc) =>
      userClassList.includes(tc)
    ).length;

    // Penalize extra classes
    const extraClasses = userClassList.filter(
      (uc) => !targetClasses.includes(uc)
    ).length;

    const matchRatio = matched / targetClasses.length;
    const penalty = Math.min(extraClasses * 0.05, 0.3);
    const estimatedAccuracy = Math.max(0, Math.min(1, matchRatio - penalty));

    setAccuracy(estimatedAccuracy);
  }, [userClasses, challenge]);

  // Handle submit
  const handleSubmit = useCallback(async () => {
    if (!challenge || !session || isSubmitting) return;

    setIsSubmitting(true);
    setAttempts((prev) => prev + 1);

    try {
      const res = await fetch('/api/scores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeId: challenge._id,
          chars,
          accuracy,
          score,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error('Failed to submit score:', err);
    } finally {
      setIsSubmitting(false);
    }
  }, [challenge, session, chars, accuracy, score, isSubmitting]);

  return (
    <div id="play-page" className="h-[calc(100vh-3.5rem)] flex flex-col">
      {/* Split screen */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* LEFT: Target Panel */}
        <div className="w-full lg:w-1/2 border-b lg:border-b-0 lg:border-r border-border flex flex-col bg-bg-surface min-h-0">
          <TargetPanel challenge={challenge} loading={loading} />
        </div>

        {/* RIGHT: Editor + Preview */}
        <div className="w-full lg:w-1/2 flex flex-col min-h-0 bg-bg-primary">
          {/* Editor */}
          <div className="h-[180px] lg:h-[200px] border-b border-border flex-shrink-0">
            <Editor value={userClasses} onChange={setUserClasses} />
          </div>

          {/* Live Preview */}
          <div className="flex-1 relative overflow-hidden min-h-0">
            <div className="absolute top-3 left-3 z-10 px-2 py-1 rounded-md text-[10px] font-bold text-text-muted bg-bg-primary/80 border border-border backdrop-blur-sm">
              PREVIEW
            </div>
            <iframe
              id="preview-iframe"
              ref={previewIframeRef}
              srcDoc={previewHTML}
              sandbox="allow-scripts"
              className="w-full h-full border-0"
              title="Live Preview"
            />
          </div>
        </div>
      </div>

      {/* Bottom: Score Bar */}
      <ScoreBar
        accuracy={accuracy}
        chars={chars}
        score={score}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        isAuthenticated={!!session}
      />

      {/* Success overlay */}
      {submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="glass-bright rounded-2xl p-8 max-w-sm mx-4 text-center animate-slide-up">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">Score Submitted!</h2>
            <p className="text-text-muted text-sm mb-2">
              You scored <span className="text-accent font-bold">{score}</span> points
            </p>
            <p className="text-text-dim text-xs mb-6">
              Accuracy: {(accuracy * 100).toFixed(1)}% • {chars} characters • Attempt #{attempts}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setSubmitted(false)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-bg-elevated text-text-muted text-sm font-medium border border-border hover:border-accent/30 transition-colors"
              >
                Try Again
              </button>
              <a
                href="/leaderboard"
                className="flex-1 px-4 py-2.5 rounded-xl bg-accent text-bg-primary text-sm font-semibold hover:bg-accent/90 transition-colors text-center"
              >
                Leaderboard
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
