import type { Certification } from "@/types/learning";
import { Python_Certification } from "./certifications/python";
import { AI_Engineering_Certification } from "./certifications/ai-engineering";
import { Cpp_Certification } from "./certifications/cpp-systems";
import { Backend_Certification } from "./certifications/backend-development";

export const ALL_CERTIFICATIONS: Certification[] = [
  Python_Certification,
  AI_Engineering_Certification,
  Cpp_Certification,
  Backend_Certification,
];

export function getCertificationBySlug(slug: string): Certification | undefined {
  return ALL_CERTIFICATIONS.find((cert) => cert.slug === slug);
}
