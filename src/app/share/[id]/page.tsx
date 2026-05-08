import type { Metadata } from 'next';
import SharePageClient from './SharePageClient';

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;

  // Try to fetch share data for OG tags
  try {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/share/${id}`, {
      cache: 'no-store',
    });

    if (res.ok) {
      const data = await res.json();
      return {
        title: `${data.user.name} scored ${data.score.score} on TailwindDuel`,
        description: `Challenge #${data.challengeNumber} — ${data.score.chars} characters, ${(data.score.accuracy * 100).toFixed(1)}% accuracy. Can you beat this score?`,
        openGraph: {
          title: `${data.user.name} scored ${data.score.score} on TailwindDuel`,
          description: `Challenge #${data.challengeNumber} — Can you beat this score?`,
          type: 'website',
        },
        twitter: {
          card: 'summary_large_image',
          title: `${data.user.name} scored ${data.score.score} on TailwindDuel`,
          description: `Challenge #${data.challengeNumber} — Can you beat this score?`,
        },
      };
    }
  } catch {
    // Fallback metadata
  }

  return {
    title: 'TailwindDuel — Score Share',
    description: 'Check out this TailwindDuel score! Can you beat it?',
  };
}

export default async function SharePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <SharePageClient scoreId={id} />;
}
