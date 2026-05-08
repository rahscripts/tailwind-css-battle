import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Score from '@/models/Score';
import User from '@/models/User';

export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ challengeId: string }> }
) {
  try {
    const { challengeId } = await params;

    await connectToDatabase();

    const scores = await Score.find({ challengeId })
      .sort({ score: -1 })
      .limit(20)
      .lean();

    // Fetch user data for each score
    const userIds = scores.map((s: any) => s.userId);
    const users = await User.find({ _id: { $in: userIds } }).lean();
    const userMap = new Map(users.map((u: any) => [u._id.toString(), u]));

    const leaderboard = scores.map((s: any, index: number) => {
      const user = userMap.get(s.userId.toString());
      return {
        rank: index + 1,
        userId: s.userId.toString(),
        userName: user?.name || 'Anonymous',
        userImage: user?.image || '',
        score: s.score,
        chars: s.chars,
        createdAt: s.createdAt,
      };
    });

    return NextResponse.json(leaderboard);
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json([], { status: 200 });
  }
}
