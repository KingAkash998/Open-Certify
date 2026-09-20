import { Certification } from "@/types/learning";
import { AI_Engineering_Certification } from "./certifications/ai-engineering";
import { Python_Certification } from "./certifications/python";

export const ALL_CERTIFICATIONS: Certification[] = [
  Python_Certification,
  AI_Engineering_Certification,
  {
    id: "cert-cpp",
    slug: "cpp-systems",
    title: "C++ Systems Programming",
    shortDescription:
      "Low-level memory management, modern standard library, concurrency, and performance tuning.",
    fullDescription:
      "Deep dive into C++20 standard, modern pointer semantics, low-level mechanics, and high-throughput architectures.",
    category: "Systems",
    estimatedHours: 90,
    totalModules: 6,
    status: "coming-soon",
    iconName: "code",
    modules: [],
  },
  {
    id: "cert-backend",
    slug: "backend-development",
    title: "Backend Architecture Certification",
    shortDescription:
      "Scalable REST/gRPC microservices, distributed caching, database indexing, and system design.",
    fullDescription:
      "Build high-availability web services from scratch with a focus on databases, event loops, and system engineering.",
    category: "Backend",
    estimatedHours: 100,
    totalModules: 7,
    status: "coming-soon",
    iconName: "server",
    modules: [],
  },
];

export function getCertificationBySlug(
  slug: string,
): Certification | undefined {
  return ALL_CERTIFICATIONS.find((cert) => cert.slug === slug);
}