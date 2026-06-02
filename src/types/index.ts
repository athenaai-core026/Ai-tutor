// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthSession {
  user: User;
  accessToken: string;
  refreshToken?: string;
  expiresAt: Date;
}

// Tutoring Session Types
export interface TutoringSession {
  id: string;
  userId: string;
  subject: string;
  topic: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  startedAt: Date;
  endedAt?: Date;
  duration: number; // in minutes
  messages: Message[];
  status: 'active' | 'completed' | 'paused';
}

export interface Message {
  id: string;
  sessionId: string;
  sender: 'user' | 'tutor';
  content: string;
  timestamp: Date;
  type: 'text' | 'image' | 'code';
}

// Learning Resources
export interface LearningResource {
  id: string;
  title: string;
  description: string;
  subject: string;
  topic: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  type: 'video' | 'article' | 'exercise' | 'quiz';
  content: string;
  mediaUrl?: string;
  duration?: number; // in minutes
  createdAt: Date;
  updatedAt: Date;
}

// Progress Tracking
export interface UserProgress {
  id: string;
  userId: string;
  subject: string;
  topic: string;
  completedLessons: number;
  totalLessons: number;
  score: number;
  lastAccessedAt: Date;
  progressPercentage: number;
}

// Quiz and Assessment
export interface Quiz {
  id: string;
  title: string;
  subject: string;
  topic: string;
  questions: Question[];
  duration: number; // in minutes
  passingScore: number;
  createdAt: Date;
}

export interface Question {
  id: string;
  quizId: string;
  text: string;
  type: 'multiple-choice' | 'short-answer' | 'essay';
  options?: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  answers: Record<string, string>;
  score: number;
  passed: boolean;
  attemptedAt: Date;
  completedAt: Date;
}

// AI Response Types
export interface AITutorResponse {
  id: string;
  sessionId: string;
  messageId: string;
  content: string;
  explanation: string;
  resources?: LearningResource[];
  suggestions?: string[];
  followUpQuestions?: string[];
  confidence: number;
  generatedAt: Date;
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: AppError;
  meta?: {
    timestamp: Date;
    requestId: string;
  };
}
