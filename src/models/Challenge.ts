import mongoose, { Schema, Document, Model } from 'mongoose';
import type { IChallenge, DifficultyLevel } from '@/types';

export interface ChallengeDocument extends Document {
  date: Date;
  difficulty: DifficultyLevel;
  targetHTML: string;
  allowedHTML: string;
  parScore: number;
  createdAt: Date;
}

const ChallengeSchema = new Schema<ChallengeDocument>(
  {
    date: {
      type: Date,
      required: true,
      unique: true,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      required: true,
    },
    targetHTML: {
      type: String,
      required: true,
    },
    allowedHTML: {
      type: String,
      required: true,
    },
    parScore: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

const Challenge: Model<ChallengeDocument> =
  mongoose.models.Challenge || mongoose.model<ChallengeDocument>('Challenge', ChallengeSchema);

export default Challenge;
