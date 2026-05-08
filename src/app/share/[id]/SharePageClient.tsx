'use client';

import { useState, useEffect } from 'react';
import ShareCard from '@/components/ShareCard';
import type { ShareData } from '@/types';

interface SharePageClientProps {
  scoreId: string;
}

export default function SharePageClient({ scoreId }: SharePageClientProps) {
  const [data, setData] = useState<ShareData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchShareData() {
      try {
        const res = await fetch(`/api/share/${scoreId}`);
        if (res.ok) {
          const shareData = await res.json();
          setData(shareData);
        } else {
          setError(true);
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchShareData();
  }, [scoreId]);

  if (error) {
    return (
      <div id="share-page" className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">Score not found</h1>
          <p className="text-text-muted text-sm mb-6">
            This score may have been removed or the link is invalid.
          </p>
          <a
            href="/play"
            className="inline-block px-6 py-3 rounded-xl bg-accent text-bg-primary font-semibold text-sm hover:bg-accent/90 transition-colors"
          >
            Play TailwindDuel
          </a>
        </div>
      </div>
    );
  }

  return (
    <div id="share-page" className="min-h-screen py-16 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-black mb-2">
            Tailwind<span className="text-accent">Duel</span>
          </h1>
          <p className="text-text-muted text-sm">Daily CSS Challenge Result</p>
        </div>

        {/* Share Card */}
        <ShareCard data={data} loading={loading} />

        {/* Decoration */}
        <div className="mt-12 text-center">
          <p className="text-text-dim text-xs">
            TailwindDuel — Match the design. Win the class.
          </p>
        </div>
      </div>
    </div>
  );
}
