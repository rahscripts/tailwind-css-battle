import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ScoreDocument extends Document {
  userId: mongoose.Types.ObjectId;
  challengeId: mongoose.Types.ObjectId;
  chars: number;
  accuracy: number;
  score: number;
  createdAt: Date;
}

const ScoreSchema = new Schema<ScoreDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    challengeId: {
      type: Schema.Types.ObjectId,
      ref: 'Challenge',
      required: true,
    },
    chars: {
      type: Number,
      required: true,
    },
    accuracy: {
      type: Number,
      required: true,
      min: 0,
      max: 1,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

// Index for leaderboard queries
ScoreSchema.index({ challengeId: 1, score: -1 });
ScoreSchema.index({ userId: 1, challengeId: 1 });

const Score: Model<ScoreDocument> =
  mongoose.models.Score || mongoose.model<ScoreDocument>('Score', ScoreSchema);

export default Score;
