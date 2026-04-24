export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export interface AnalysisResult {
  topic: string;
  concepts: string[];
  conceptSummary: string;
  similarProblems: Problem[];
  fillInBlanks: FillInBlankProblem[];
}

export interface Problem {
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface FillInBlankProblem {
  sentence: string;
  answer: string;
  hint: string;
}
