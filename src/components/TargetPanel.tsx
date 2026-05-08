'use client';

import type { TargetPanelProps, DifficultyLevel } from '@/types';
import { getTargetPreviewHTML } from '@/lib/seedChallenge';

const difficultyConfig: Record<DifficultyLevel, { label: string; color: string; bg: string }> = {
  easy: { label: 'Easy', color: 'text-success', bg: 'bg-success/10 border-success/20' },
  medium: { label: 'Medium', color: 'text-warning', bg: 'bg-warning/10 border-warning/20' },
  hard: { label: 'Hard', color: 'text-danger', bg: 'bg-danger/10 border-danger/20' },
};

export default function TargetPanel({ challenge, loading }: TargetPanelProps) {
  if (loading) {
    return (
      <div id="target-panel" className="flex flex-col h-full">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="h-5 w-32 bg-bg-elevated rounded animate-pulse" />
          <div className="h-5 w-16 bg-bg-elevated rounded animate-pulse" />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-48 h-32 bg-bg-elevated rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (!challenge) {
    return (
      <div id="target-panel" className="flex flex-col h-full items-center justify-center">
        <p className="text-text-muted text-sm">No challenge loaded</p>
      </div>
    );
  }

  const difficulty = difficultyConfig[challenge.difficulty];
  const previewHTML = getTargetPreviewHTML(challenge.targetHTML);

  return (
    <div id="target-panel" className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-text-primary">
            Target Design
          </span>
          <span className="text-xs text-text-dim">•</span>
          <span className="text-xs text-text-muted">Match this exactly</span>
        </div>
        <span
          className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${difficulty.bg} ${difficulty.color}`}
        >
          {difficulty.label}
        </span>
      </div>

      {/* Target preview iframe */}
      <div className="flex-1 relative overflow-hidden">
        <iframe
          id="target-iframe"
          srcDoc={previewHTML}
          sandbox="allow-scripts"
          className="w-full h-full border-0"
          title="Target Design Preview"
        />
        {/* Corner badge */}
        <div className="absolute top-3 right-3 px-2 py-1 rounded-md text-[10px] font-bold text-accent bg-bg-primary/80 border border-border backdrop-blur-sm">
          TARGET
        </div>
      </div>

      {/* Footer info */}
      <div className="px-4 py-2.5 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-text-dim uppercase tracking-wider">Allowed HTML</span>
            <span className="text-xs text-text-muted mt-0.5">{challenge.allowedHTML}</span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-text-dim uppercase tracking-wider">Par Score</span>
          <span className="text-sm font-bold text-accent">{challenge.parScore}</span>
        </div>
      </div>
    </div>
  );
}
