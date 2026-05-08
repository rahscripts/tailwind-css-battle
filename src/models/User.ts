import mongoose, { Schema, Document, Model } from 'mongoose';
import type { AuthProvider } from '@/types';

export interface UserDocument extends Document {
  name: string;
  email: string;
  image: string;
  provider: AuthProvider;
  createdAt: Date;
}

const UserSchema = new Schema<UserDocument>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    image: {
      type: String,
      default: '',
    },
    provider: {
      type: String,
      enum: ['github', 'google', 'twitter'],
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

const User: Model<UserDocument> =
  mongoose.models.User || mongoose.model<UserDocument>('User', UserSchema);

export default User;
