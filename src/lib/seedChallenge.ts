import type { IChallenge, DifficultyLevel } from '@/types';

/**
 * Returns the seed challenge data for today.
 * This is the default challenge used when no challenge exists in the DB.
 */
export function getSeedChallenge(): Omit<IChallenge, '_id' | 'createdAt'> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return {
    date: today,
    difficulty: 'easy' as DifficultyLevel,
    targetHTML:
      '<div class="w-36 h-24 rounded-xl bg-sky-400 flex items-center justify-center"><div class="w-14 h-14 rounded-full bg-white"></div></div>',
    allowedHTML: 'outer div + one inner div only',
    parScore: 847,
  };
}

/**
 * Returns the target HTML for rendering the seed challenge.
 * Used for the preview panel.
 */
export function getTargetPreviewHTML(targetHTML: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {
      margin: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background-color: #060912;
    }
  </style>
</head>
<body>
  ${targetHTML}
</body>
</html>`;
}

/**
 * Builds the preview HTML with user-supplied Tailwind classes.
 * The user's classes are applied to the outer div.
 */
export function buildPreviewHTML(userClasses: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {
      margin: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background-color: #060912;
    }
  </style>
</head>
<body>
  <div class="${userClasses}">
    <div></div>
  </div>
</body>
</html>`;
}
