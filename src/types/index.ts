export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type AuthProvider = 'github' | 'google' | 'twitter';

// ─── Database Document Interfaces ─────────────────────────────────

export interface IChallenge {
  _id: string;
  date: Date;
  difficulty: DifficultyLevel;
  targetHTML: string;
  allowedHTML: string;
  parScore: number;
  createdAt: Date;
}

export interface IScore {
  _id: string;
  userId: string;
  challengeId: string;
  chars: number;
  accuracy: number;
  score: number;
  createdAt: Date;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  image: string;
  provider: AuthProvider;
  createdAt: Date;
}

// ─── API Request/Response Types ───────────────────────────────────

export interface ScoreSubmission {
  challengeId: string;
  chars: number;
  accuracy: number;
  score: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  userImage: string;
  score: number;
  chars: number;
  createdAt: Date;
}

export interface ShareData {
  score: IScore;
  user: Pick<IUser, 'name' | 'image'>;
  challenge: Pick<IChallenge, 'date' | 'difficulty'>;
  challengeNumber: number;
}

// ─── Component Prop Types ─────────────────────────────────────────

export interface NavBarProps {
  className?: string;
}

export interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  maxChars?: number;
}

export interface TargetPanelProps {
  challenge: IChallenge | null;
  loading?: boolean;
}

export interface ScoreBarProps {
  accuracy: number;
  chars: number;
  score: number;
  onSubmit: () => void;
  isSubmitting?: boolean;
  isAuthenticated?: boolean;
}

export interface LeaderboardProps {
  entries: LeaderboardEntry[];
  loading?: boolean;
  compact?: boolean;
}

export interface ShareCardProps {
  data: ShareData | null;
  loading?: boolean;
}
