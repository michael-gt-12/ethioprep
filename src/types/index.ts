export type StreamType = "science" | "social" | "both" | "undecided";

export type RoleType = "student" | "teacher" | "admin";

export type DifficultyLevel = "easy" | "medium" | "hard";

export type AnswerOption = "a" | "b" | "c" | "d";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: RoleType;
  stream?: StreamType;
  school?: string | null;
  grade?: number | null;
  image?: string | null;
}

export interface SubjectMetadata {
  id: string;
  name: string;
  nameAm?: string | null;
  stream: StreamType;
  description?: string | null;
  iconUrl?: string | null;
  isActive: boolean;
}

export interface TopicMetadata {
  id: string;
  subjectId: string;
  name: string;
  description?: string | null;
  questionCount: number;
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  topicName: string;
  subjectId: string;
  subjectName: string;
  year: number;
  stem: string;
  options: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  imageUrl?: string | null;
  difficulty: DifficultyLevel;
  correctOption?: AnswerOption;
  explanation?: string;
}

export interface QuizSubmissionResult {
  sessionId: string;
  score: number;
  total: number;
  accuracyPct: number;
  totalTimeSeconds: number;
  results: Array<{
    questionId: string;
    stem: string;
    options: { a: string; b: string; c: string; d: string };
    selectedOption: AnswerOption;
    correctOption: AnswerOption;
    isCorrect: boolean;
    explanation: string;
    timeSpentSeconds: number;
    topicName: string;
    subjectName: string;
  }>;
}
