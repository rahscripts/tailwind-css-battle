import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Score from '@/models/Score';
import User from '@/models/User';
import Challenge from '@/models/Challenge';

export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ scoreId: string }> }
) {
  try {
    const { scoreId } = await params;

    await connectToDatabase();

    const score = await Score.findById(scoreId).lean();
    if (!score) {
      return NextResponse.json(
        { error: 'Score not found' },
        { status: 404 }
      );
    }

    const [user, challenge] = await Promise.all([
      User.findById((score as any).userId).lean(),
      Challenge.findById((score as any).challengeId).lean(),
    ]);

    if (!user || !challenge) {
      return NextResponse.json(
        { error: 'Related data not found' },
        { status: 404 }
      );
    }

    // Calculate challenge number (days since first challenge)
    const firstChallenge = await Challenge.findOne().sort({ date: 1 }).lean();
    const challengeNumber = firstChallenge
      ? Math.floor(
          ((challenge as any).date.getTime() - (firstChallenge as any).date.getTime()) /
            (1000 * 60 * 60 * 24)
        ) + 1
      : 1;

    return NextResponse.json({
      score: {
        _id: (score as any)._id.toString(),
        chars: (score as any).chars,
        accuracy: (score as any).accuracy,
        score: (score as any).score,
        createdAt: (score as any).createdAt,
      },
      user: {
        name: (user as any).name,
        image: (user as any).image,
      },
      challenge: {
        date: (challenge as any).date,
        difficulty: (challenge as any).difficulty,
      },
      challengeNumber,
    });
  } catch (error) {
    console.error('Error fetching share data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch share data' },
      { status: 500 }
    );
  }
}
