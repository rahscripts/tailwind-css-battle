/**
 * Scoring logic for TailwindDuel.
 *
 * Score formula:
 *   score = Math.round(accuracy * 10000 - chars * 10)
 *   Minimum score is 0.
 *
 * accuracy: 0 to 1 (matching pixels / total pixels)
 * chars: number of characters in user's Tailwind classes
 */

export function calculateScore(accuracy: number, chars: number): number {
  const raw = Math.round(accuracy * 10000 - chars * 10);
  return Math.max(0, raw);
}

/**
 * Format accuracy as a percentage string.
 */
export function formatAccuracy(accuracy: number): string {
  return `${(accuracy * 100).toFixed(1)}%`;
}

/**
 * Get a qualitative label for the score.
 */
export function getScoreLabel(score: number): string {
  if (score >= 9000) return 'Perfect!';
  if (score >= 7000) return 'Excellent';
  if (score >= 5000) return 'Great';
  if (score >= 3000) return 'Good';
  if (score >= 1000) return 'Getting there';
  return 'Keep trying';
}
