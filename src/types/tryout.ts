export type SubtestId =
  | 'pu'     // Penalaran Umum
  | 'pbm'    // Pemahaman Bacaan dan Menulis
  | 'ppu'    // Pengetahuan dan Pemahaman Umum
  | 'pk'     // Pengetahuan Kuantitatif
  | 'lit_ind'// Literasi dalam Bahasa Indonesia
  | 'lit_ing'// Literasi dalam Bahasa Inggris
  | 'pm';    // Penalaran Matematika

export interface SubtestMeta {
  id: SubtestId;
  name: string;
  category: 'TPS' | 'Literasi';
  durationMinutes: number; // Official or simulation duration
  questionCount: number;
  description: string;
}

export interface QuestionOption {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
}

export interface Question {
  id: string;
  subtestId: SubtestId;
  number: number;
  stimulus?: string; // Optional reading passage, table, or context
  questionText: string;
  options: QuestionOption[];
  correctKey: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation: string;
  difficulty: 'Mudah' | 'Sedang' | 'HOTS';
  topic: string;
}

export interface TryOutPackage {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  type: 'full' | 'tps' | 'literasi' | 'mini';
  badge: string;
  difficulty: 'Standar UTBK' | 'HOTS Intensif' | 'Simulasi Nasional';
  totalDurationMinutes: number;
  totalQuestions: number;
  participantsCount: number;
  subtests: {
    meta: SubtestMeta;
    questions: Question[];
  }[];
  isPopular?: boolean;
  isNew?: boolean;
}

export interface SubtestAnswerState {
  answers: Record<string, 'A' | 'B' | 'C' | 'D' | 'E' | null>; // questionId -> option
  flagged: Record<string, boolean>; // questionId -> ragu-ragu
  timeRemainingSeconds: number;
  isCompleted: boolean;
}

export interface ExamSessionState {
  packageId: string;
  startedAt: string;
  currentSubtestIndex: number;
  subtestStates: Record<SubtestId, SubtestAnswerState>;
  isFinished: boolean;
  finishedAt?: string;
}

export interface SubtestScoreResult {
  subtestId: SubtestId;
  subtestName: string;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unanswered: number;
  rawScorePercentage: number;
  irtScore: number; // Scaled 200 - 1000
  nationalAverageIrt: number;
  percentile: number; // 0 - 100
  accuracy: number;
  strengthCategory: 'Sangat Unggul' | 'Kuat' | 'Rata-rata' | 'Perlu Latihan' | 'Prioritas Belajar';
}

export interface PTNPassingGrade {
  university: string;
  campusName: string;
  faculty: string;
  major: string;
  minimumScore: number;
  quota: number;
  applicants: number;
  category: 'Saintek' | 'Soshum' | 'Campuran';
}

export interface ExamSubmissionResult {
  id: string;
  packageId: string;
  packageTitle: string;
  submittedAt: string;
  totalDurationSeconds: number;
  overallIrtScore: number;
  percentileRank: number; // e.g. 92.5
  totalQuestions: number;
  totalCorrect: number;
  totalIncorrect: number;
  totalUnanswered: number;
  subtestScores: SubtestScoreResult[];
  answers: Record<string, 'A' | 'B' | 'C' | 'D' | 'E' | null>;
  flagged: Record<string, boolean>;
  targetEvaluation: {
    university: string;
    major: string;
    targetScore: number;
    acceptanceProbability: number; // 0 - 100
    status: 'Sangat Aman' | 'Peluang Tinggi' | 'Kompetitif' | 'Berisiko';
    recommendation: string;
  };
}
