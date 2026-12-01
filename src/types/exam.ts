export type ExamType = 'ielts' | 'toefl' | 'toefl-itp';

export type MockItemFormat =
  | 'mcq-single'
  | 'mcq-multi'
  | 'tfng'
  | 'ynng'
  | 'gap-fill'
  | 'matching'
  | 'complete-words'
  | 'build-sentence';

export type ToeflModuleStage = 'm1' | 'm2-lower' | 'm2-upper';

/**
 * Single half-masked word blank for TOEFL iBT 2026 "Complete the Words" (C-Test).
 * `cTestParagraph` uses `{{<id>}}` placeholders where the UI renders `prefix`
 * immediately followed by an inline text input graded case-insensitively against `answers`.
 */
export interface CTestBlank {
  id: string;
  prefix: string;
  answers: string[];
}

export interface ExamQuestionOption {
  id: string;
  text: string;
}

export interface ExamQuestion {
  id: string;
  section: 'listening' | 'reading' | 'writing' | 'speaking' | 'structure';
  type:
    | 'multiple-choice'
    | 'true-false-not-given'
    | 'yes-no-not-given'
    | 'matching-headings'
    | 'sentence-completion'
    | 'integrated-summary'
    | 'complete-words'
    | 'build-sentence'
    | 'structure-written-expression';
  questionNumber: number;
  prompt: string;
  contextPassage?: string;
  audioPlaceholderText?: string;
  options?: ExamQuestionOption[];
  correctAnswer: string | string[];
  explanation: string;
  skillTested: string;
  itemFormat?: MockItemFormat;
  questionTypeLabel?: string;
  acceptedAnswers?: string[];
  maxWords?: number;
  multiCorrectIndices?: number[];
  wordTiles?: string[];
  acceptedSentence?: string;
  cTestParagraph?: string;
  cTestBlanks?: CTestBlank[];
  evidenceQuote?: string;
  moduleStage?: ToeflModuleStage;
}

export interface MockExamSection {
  id: string;
  sectionName: string;
  timeLimitMinutes: number;
  instructions: string;
  moduleStage?: ToeflModuleStage;
  passage?: {
    title: string;
    text: string;
    wordCount: number;
  };
  questions: ExamQuestion[];
}

export interface MockExam {
  id: string;
  type: ExamType;
  title: string;
  subtitle: string;
  difficulty: string;
  totalTimeMinutes: number;
  totalQuestions: number;
  description: string;
  sections: MockExamSection[];
}

export type MockQuestion = ExamQuestion;
export type MockSection = MockExamSection;

export interface ScoreBandConversion {
  rawScoreRange: [number, number];
  bandScore: number;
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  description: string;
}
