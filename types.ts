
export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard'
}

export interface User {
  name: string;
  email: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Message {
  id: string;
  role: 'ai' | 'user';
  content: string;
  timestamp: Date;
}

export interface InterviewSession {
  role: Role;
  difficulty: Difficulty;
  questionCount: number;
  currentQuestionIndex: number;
  messages: Message[];
  status: 'initial' | 'interviewing' | 'completed';
}

export interface EvaluationResult {
  scores: {
    clarity: number;
    technicalAccuracy: number;
    confidence: number;
    communication: number;
  };
  overallScore: number;
  strengths: string[];
  areasToImprove: string[];
  sampleBetterAnswer: string;
  finalSummary: string;
}

export interface InterviewReport {
  session: InterviewSession;
  evaluation: EvaluationResult;
}
