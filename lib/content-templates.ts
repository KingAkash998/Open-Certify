export type TemplateKind = "certification" | "module" | "lesson" | "lab";

interface TemplateContext {
  certId?: string;
  moduleCount?: number;
}

// Starting points for new content. The editor shows these as JSON for the author to fill in.
export function contentTemplate(kind: TemplateKind, context: TemplateContext = {}): string {
  const templates = {
    certification: {
      id: "cert-new",
      slug: "new-certification",
      title: "New certification",
      shortDescription: "One sentence that appears on the card.",
      fullDescription: "A longer description of what the learner will be able to do.",
      category: "Python",
      estimatedHours: 40,
      status: "coming-soon",
      iconName: "code",
    },
    module: {
      id: `module-${(context.moduleCount ?? 0) + 1}`,
      slug: "new-module",
      certificationId: context.certId ?? "",
      title: "New module",
      description: "What this module teaches.",
      order: (context.moduleCount ?? 0) + 1,
      projectsCount: 0,
    },
    lesson: {
      id: "lesson-new",
      slug: "new-lesson",
      title: "New lesson",
      durationMinutes: 20,
      difficulty: "Beginner",
      objectives: ["What the learner can do after this lesson"],
      overview: "One or two sentences about this lesson.",
      videoUrl: "",
      theory: [
        { id: "section-1", title: "First section", content: "Explain the idea in simple words." },
      ],
      quizQuestions: [
        {
          id: "question-1",
          type: "multiple-choice",
          question: "Write the question here?",
          options: ["First option", "Second option", "Third option"],
          answer: "First option",
          explanation: "Why this answer is right.",
        },
      ],
      keyTakeaways: ["One thing to remember"],
    },
    lab: {
      id: "lab-new",
      slug: "lab-new-project",
      afterLesson: "",
      title: "Lab: New project",
      overview: "One sentence about what the learner builds.",
      difficulty: "Beginner",
      estimatedMinutes: 20,
      language: "python",
      scenario: "A short real-world story that explains why this program is useful.",
      requirements: ["The first thing the program must do"],
      starterCode: "# Write your code here\n",
      hints: ["A small hint"],
      solution: "",
      tests: [{ name: "Example", stdin: "", expected: "The exact output the program must print" }],
    },
  };

  return JSON.stringify(templates[kind], null, 2);
}
