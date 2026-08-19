export interface VocabItem {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaningVi: string;
  exampleEn: string;
  exampleVi: string;
  collocations?: string[];
}

export interface GrammarPoint {
  title: string;
  descriptionVi: string;
  usage: {
    tense: string;
    formula: string;
    keywords: string[];
    exampleEn: string;
    exampleVi: string;
  }[];
  notes: string[];
}

export interface ExerciseQuestion {
  id: string;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanationVi: string;
}

export type CognitiveLevel = 'ALL' | 'NHAN_BIET' | 'THONG_HIEU' | 'VAN_DUNG';

export interface StudentProfile {
  studentName: string;
  className: string;
}

export interface QuizQuestion {
  id: number;
  unitId: string;
  unitName: string;
  question: string;
  options: string[];
  correct: number; // 0, 1, 2, 3
  difficulty: 'NHAN_BIET' | 'THONG_HIEU' | 'VAN_DUNG';
  category: 'Từ vựng' | 'Ngữ pháp' | 'Phát âm' | 'Đọc hiểu' | 'Giao tiếp';
  explanation: string;
  teacherNote?: string;
}

export interface TestConfig {
  unitId: string;
  questionCount: number; // Max 20
  difficulty: CognitiveLevel;
}

export interface TestResult {
  id: string;
  studentName: string;
  className: string;
  unitName: string;
  totalQuestions: number;
  correctAnswers: number;
  scorePercentage: number;
  timeSpentSeconds: number;
  completedAt: string;
  gradeLabel: string;
  breakdown: {
    nhanBiet: { total: number; correct: number };
    thongHieu: { total: number; correct: number };
    vanDung: { total: number; correct: number };
  };
  teacherComments: {
    summary: string;
    strengths: string[];
    improvements: string[];
    actionPlan: string;
  };
}
