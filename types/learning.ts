
export type CertificationCategory =
  | "AI"
  | "Backend"
  | "Language"
  | "Data Science"
  | "Python"
  | "Systems";


export interface Formula {
  name: string;
  expression: string;
  explanation: string;
}

export interface CodeExample {
  language: 'python' | 'text' | 'bash';
  title: string;
  code: string;
  expectedOutput?: string;
  explanation: string;
  notes?: string[];
}

export interface Example {
  title: string;
  problem?: string;
  solution?: string;
  explanation: string;
}

export interface TheorySection {
  id: string;
  title: string;
  content: string;
  keyPoints?: string[];
  formulas?: Formula[];
  codeExamples?: CodeExample[];
  examples?: Example[];
  notes?: string[];
}

export interface LessonQuizQuestion {
  id: string;
  question: string;
  type:
    | 'multiple-choice'
    | 'short-answer'
    | 'coding'
    | 'calculation'
    | 'code-output'
    | 'debugging';
  options?: string[];
  answer: string;
  explanation: string;
}

export interface CodingExercise {
  id: string;
  title: string;
  problem: string;
  requirements: string[];
  starterCode?: string;
  expectedBehavior: string;
  hints?: string[];
  solution: string;
  explanation: string;
}

export interface CommonMistake {
  title: string;
  mistake: string;
  whyItHappens: string;
  correctApproach: string;
  example?: string;
}

// ---------------------------------------------------------------------------
// Core Hierarchy (Lesson -> Module -> Certification)
// ---------------------------------------------------------------------------

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  durationMinutes: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  objectives: string[];

  // Optional enriched fields
  overview?: string;
  practiceQuestions?: string[];
  theory?: TheorySection[];
  keyTakeaways?: string[];
  quizQuestions?: LessonQuizQuestion[];
  codingExercises?: CodingExercise[];
  commonMistakes?: CommonMistake[];
  furtherLearning?: string[];
}

export interface Module {
  id: string;
  slug: string;
  certificationId: string;
  title: string;
  description: string;
  order: number;
  labsCount: number;
  projectsCount: number;
  lessons: Lesson[];
}

export interface Certification {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category?: CertificationCategory;
  estimatedHours: number;
  totalModules: number;
  status: 'available' | 'coming-soon' | string;
  iconName: 'code' | string;
  modules: Module[];
}

// ---------------------------------------------------------------------------
// Standalone Practice & Assessment Schemas (Legacy/Global arrays)
// ---------------------------------------------------------------------------

export interface MCQOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface PracticeQuestion {
  id: string;
  lessonId: string;
  type: 'mcq';
  prompt: string;
  options: MCQOption[];
  explanation: string;
}

export interface CodeExerciseData {
  id: string;
  title: string;
  instructions: string;
  initialCode: string;
  hint: string;
  expectedOutput: string;
}

export interface CodeChallenge {
  id: string;
  lessonId: string;
  title: string;
  prompt: string;
  starterCode: string;
  solutionCode: string;
  testCases: CodeExerciseData[];
  hints: string[];
}