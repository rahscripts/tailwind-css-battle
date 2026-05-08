import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Score from '@/models/Score';
import User from '@/models/User';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Authentication required. Please log in to save your score.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { challengeId, chars, accuracy, score } = body;

    // Validate required fields
    if (!challengeId || chars === undefined || accuracy === undefined || score === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: challengeId, chars, accuracy, score' },
        { status: 400 }
      );
    }

    // Validate ranges
    if (accuracy < 0 || accuracy > 1) {
      return NextResponse.json(
        { error: 'Accuracy must be between 0 and 1' },
        { status: 400 }
      );
    }

    if (chars < 0 || score < 0) {
      return NextResponse.json(
        { error: 'Chars and score must be non-negative' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Find user by email
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const newScore = await Score.create({
      userId: user._id,
      challengeId,
      chars,
      accuracy,
      score,
    });

    return NextResponse.json(newScore, { status: 201 });
  } catch (error) {
    console.error('Error saving score:', error);
    return NextResponse.json(
      { error: 'Failed to save score' },
      { status: 500 }
    );
  }
}
