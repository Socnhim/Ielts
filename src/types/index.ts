export type UserRole = 'STUDENT' | 'TEACHER' | 'ADMIN';
export type SkillType = 'LISTENING' | 'READING' | 'WRITING' | 'SPEAKING';
export type BandLevel = 'BAND_0_3' | 'BAND_3_45' | 'BAND_45_65' | 'BAND_65_8';
export type TestType = 'FULL_MOCK' | 'LISTENING' | 'READING' | 'WRITING' | 'SPEAKING' | 'MINI_QUIZ';
export type QuestionType = 'MCQ' | 'MATCHING_HEADINGS' | 'SENTENCE_COMPLETION' | 'TRUE_FALSE_NOT_GIVEN' | 'SHORT_ANSWER' | 'FILL_IN_BLANK' | 'LABELING' | 'SUMMARY_COMPLETION';
export type AttemptStatus = 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED' | 'TIMED_OUT';
export type WritingTaskType = 'TASK_1' | 'TASK_2';
export type SpeakingPart = 'PART_1' | 'PART_2' | 'PART_3';

export interface User {
  id: string;
  email: string;
  name: string | null;
  avatar: string | null;
  role: UserRole;
  band: number;
  targetBand: number;
  targetDate: string | null;
  xp: number;
  streak: number;
  isPremium: boolean;
}

export interface TestSection {
  id: string;
  skill: SkillType;
  title: string;
  duration: number;
  order: number;
  passage: string | null;
  questions: Question[];
}

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string | null;
  order: number;
  points: number;
}

export interface TestData {
  id: string;
  title: string;
  type: TestType;
  difficulty: BandLevel;
  duration: number;
  isFree: boolean;
  sections: TestSection[];
}

export interface TestAnswer {
  questionId: string;
  answer: string;
}

export interface WritingFeedback {
  bandScore: number;
  taskResponse: number;
  coherence: number;
  lexical: number;
  grammar: number;
  feedback: string;
  corrections: string;
  rewrite: string;
}

export interface SpeakingFeedback {
  bandScore: number;
  fluency: number;
  pronunciation: number;
  lexical: number;
  grammar: number;
  feedback: string;
}

export interface DashboardStats {
  overallBand: number;
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
  testsCompleted: number;
  streak: number;
  xp: number;
  weeklyProgress: { day: string; minutes: number }[];
  skillProgress: { skill: string; band: number; change: number }[];
  recentActivity: { id: string; type: string; title: string; score: number; date: string }[];
}

export interface BandConversion {
  rawScore: number;
  bandScore: number;
}

export const LISTENING_BAND_TABLE: BandConversion[] = [
  { rawScore: 39, bandScore: 9.0 }, { rawScore: 37, bandScore: 8.5 },
  { rawScore: 35, bandScore: 8.0 }, { rawScore: 33, bandScore: 7.5 },
  { rawScore: 30, bandScore: 7.0 }, { rawScore: 27, bandScore: 6.5 },
  { rawScore: 23, bandScore: 6.0 }, { rawScore: 20, bandScore: 5.5 },
  { rawScore: 16, bandScore: 5.0 }, { rawScore: 13, bandScore: 4.5 },
  { rawScore: 10, bandScore: 4.0 }, { rawScore: 6, bandScore: 3.5 },
  { rawScore: 4, bandScore: 3.0 },
];

export const READING_BAND_TABLE: BandConversion[] = [
  { rawScore: 39, bandScore: 9.0 }, { rawScore: 37, bandScore: 8.5 },
  { rawScore: 35, bandScore: 8.0 }, { rawScore: 33, bandScore: 7.5 },
  { rawScore: 30, bandScore: 7.0 }, { rawScore: 27, bandScore: 6.5 },
  { rawScore: 23, bandScore: 6.0 }, { rawScore: 19, bandScore: 5.5 },
  { rawScore: 15, bandScore: 5.0 }, { rawScore: 13, bandScore: 4.5 },
  { rawScore: 10, bandScore: 4.0 }, { rawScore: 8, bandScore: 3.5 },
  { rawScore: 6, bandScore: 3.0 },
];
