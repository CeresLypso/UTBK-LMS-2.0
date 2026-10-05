export type SubtestId = 'PU' | 'PBM' | 'PPU' | 'PK' | 'LBI' | 'LBE' | 'PM';

export type SubtestCategory = 'TPS' | 'Literasi' | 'Penalaran Matematika';

export type QuestionDifficulty = 'Mudah' | 'Sedang' | 'HOTS';

export type OptionId = 'A' | 'B' | 'C' | 'D' | 'E';

export interface SubtestMeta {
  id: SubtestId;
  name: string;
  fullName: string;
  category: SubtestCategory;
  description: string;
  durationMinutes: number;
  totalQuestions: number;
  targetAverageScore: number;
  icon: string;
  color: string;
  badgeBg: string;
  accentBorder: string;
}

export interface QuestionOption {
  id: OptionId;
  text: string;
}

export interface Question {
  id: string;
  subtestId: SubtestId;
  passageTitle?: string;
  passage?: string;
  question: string;
  options: QuestionOption[];
  correctAnswer: OptionId;
  explanation: string;
  difficulty: QuestionDifficulty;
  topic: string;
  subtopic?: string;
  hints: string[];
  hasMathFormula?: boolean;
  sourceYear?: string;
  averageTimeSeconds?: number;
}

export interface UniversityMajor {
  id: string;
  name: string;
  faculty: string;
  group: 'Saintek' | 'Soshum' | 'Campuran';
  capacity: number;
  applicantsCount: number;
  competitionRatio: string;
  targetUtbkScore: number;
  passingRatePercent: number;
  careerProspects: string[];
}

export interface UniversityFaculty {
  id: string;
  name: string;
  majorsCount: number;
}

export interface University {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  city: string;
  province: string;
  accreditation: 'Unggul' | 'A';
  rankingNational: number;
  rankingQS?: number;
  logoUrl: string;
  campusImageUrl: string;
  bannerImageUrl: string;
  description: string;
  website: string;
  targetScoreRange: {
    min: number;
    max: number;
    recommended: number;
  };
  faculties: UniversityFaculty[];
  popularMajors: UniversityMajor[];
  strengths: string[];
  color: string;
  studentCount?: number;
  dormitoryAvailable?: boolean;
}

export interface MaterialExample {
  problem: string;
  options?: string[];
  solution: string;
  explanation: string;
  tip?: string;
}

export interface MaterialSection {
  id: string;
  title: string;
  content: string;
  examples?: MaterialExample[];
}

export interface KeyFormula {
  name: string;
  formula: string;
  description: string;
}

export interface Material {
  id: string;
  subtestId: SubtestId;
  title: string;
  slug: string;
  summary: string;
  estimatedReadTimeMinutes: number;
  difficulty: QuestionDifficulty;
  tags: string[];
  sections: MaterialSection[];
  keyFormulas?: KeyFormula[];
  cheatsheetTips: string[];
  relatedQuestionIds?: string[];
}

export interface Tryout {
  id: string;
  title: string;
  description: string;
  totalQuestions: number;
  totalMinutes: number;
  subtests: SubtestId[];
  isLive: boolean;
  difficulty: QuestionDifficulty;
  participantsCount: number;
  startDate?: string;
  endDate?: string;
}

export interface SubtestScoreBreakdown {
  score: number; // IRT approximation (200 - 1000)
  correct: number;
  incorrect: number;
  unanswered: number;
  total: number;
  accuracy: number; // percentage (0 - 100)
}

export interface PassingChanceResult {
  universityId: string;
  universityName: string;
  majorId: string;
  majorName: string;
  chancePercent: number;
  targetScore: number;
  userScore: number;
  status: 'Sangat Aman' | 'Aman' | 'Peluang Sedang' | 'Ketat' | 'Sangat Berisiko';
}

export interface ExamResult {
  sessionId: string;
  tryoutId?: string;
  totalScore: number;
  subtestScores: Record<SubtestId, SubtestScoreBreakdown>;
  overallCorrect: number;
  overallIncorrect: number;
  overallUnanswered: number;
  percentileRank: number;
  passingChances: PassingChanceResult[];
  recommendations: string[];
}

export interface ExamSession {
  id: string;
  tryoutId?: string;
  subtestId?: SubtestId;
  isFullTryout: boolean;
  currentSubtestIndex: number;
  currentQuestionIndex: number;
  answers: Record<string, OptionId>;
  markedForReview: Record<string, boolean>;
  timeRemainingSeconds: number;
  isCompleted: boolean;
  startedAt: string;
  completedAt?: string;
  result?: ExamResult;
}

export interface UserTarget {
  universityId: string;
  majorId: string;
  targetScore: number;
  currentPredictedScore: number;
}
