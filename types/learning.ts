export type CertificationCategory =
  | "AI"
  | "Backend"
  | "Language"
  | "Data Science"
  | "Python"
  | "Systems";

export type CertificationStatus = "available" | "coming-soon";

export interface Formula {
  name: string;
  expression: string;
  explanation: string;
}

export interface CodeExample {
  language: "python" | "text" | "bash";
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
    | "multiple-choice"
    | "short-answer"
    | "coding"
    | "calculation"
    | "code-output"
    | "debugging";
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

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  durationMinutes: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  objectives: string[];

  // A YouTube link for the lesson, for example https://www.youtube.com/watch?v=VIDEO_ID
  videoUrl?: string;

  overview?: string;
  prerequisites?: string[];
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
  category: CertificationCategory;
  estimatedHours: number;
  totalModules: number;
  status: CertificationStatus;
  iconName: string;
  modules: Module[];
}

// Lightweight versions of the data above. They hold only what the pages
// need to draw lists and menus, so the full lesson content stays on the server.

export interface LessonOutline {
  id: string;
  slug: string;
  title: string;
  difficulty: string;
  durationMinutes: number;
  overview: string;
  hasVideo: boolean;
}

export interface ModuleOutline {
  id: string;
  slug: string;
  title: string;
  description: string;
  order: number;
  labsCount: number;
  lessons: LessonOutline[];
}

export interface CertificationOutline {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: CertificationCategory;
  estimatedHours: number;
  totalModules: number;
  status: CertificationStatus;
  modules: ModuleOutline[];
}
