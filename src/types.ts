export interface DocumentFile {
  id: string;
  name: string;
  content: string;
  size: number;
  type: string;
}

export type RoleType = 'parent' | 'student' | 'grandparent' | 'guardian';

export const ROLE_LABELS: Record<RoleType, string> = {
  parent: 'Phụ huynh',
  student: 'Học sinh',
  grandparent: 'Ông bà',
  guardian: 'Người giám hộ'
};

export interface SessionConfig {
  role: RoleType;
  personalities: string[];
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface EvaluationCriteria {
  infoAccuracy: number;     // Độ chính xác thông tin
  attitude: number;         // Thái độ
  explanation: number;      // Khả năng giải thích
  persuasiveness: number;   // Khả năng thuyết phục
  objectionHandling: number;// Khả năng xử lý phản đối
  empathy: number;          // Khả năng đồng cảm
  communication: number;    // Khả năng giao tiếp
  leadership: number;       // Khả năng dẫn dắt
}

export interface SentenceEval {
  id: number;
  question: string;
  answer: string;
  correct: string;
  missing: string;
  incorrect: string;
  suggestion: string;
}

export interface EvaluationReport {
  overallScore: number;
  criteria: EvaluationCriteria;
  sentenceEvaluation: SentenceEval[];
  commonErrors: string[];
  sampleAnswers: Array<{
    originalQuestion: string;
    originalAnswer: string;
    betterAnswer: string;
    explanation: string;
  }>;
  actionableAdvice: {
    difficultPersonalities: string;
    outOfDocument: string;
    missingInfo: string;
  };
}

export interface TrainingSession {
  id: string;
  config: SessionConfig;
  documents: DocumentFile[];
  messages: Message[];
  evaluation?: EvaluationReport;
  createdAt: string;
  isCompleted: boolean;
}
