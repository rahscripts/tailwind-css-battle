import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Challenge from '@/models/Challenge';
import { getSeedChallenge } from '@/lib/seedChallenge';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectToDatabase();

    // Get start and end of today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    let challenge = await Challenge.findOne({
      date: { $gte: today, $lt: tomorrow },
    });

    // If no challenge exists for today, seed one
    if (!challenge) {
      const seed = getSeedChallenge();
      challenge = await Challenge.create(seed);
    }

    return NextResponse.json(challenge);
  } catch (error) {
    console.error('Error fetching today\'s challenge:', error);

    // If DB is not connected, return the seed challenge directly
    const seed = getSeedChallenge();
    return NextResponse.json({
      _id: 'seed',
      ...seed,
      createdAt: new Date(),
    });
  }
}
