import type { Certification } from "@/types/learning";
import { Python_Certification } from "./certifications/python";
import { AI_Engineering_Certification } from "./certifications/ai-engineering";
import { Cpp_Certification } from "./certifications/cpp-systems";
import { Backend_Certification } from "./certifications/backend-development";

// The website reads courses from the database. These files are the source that
// the seed script (npm run seed) copies into the database.
export const ALL_CERTIFICATIONS: Certification[] = [
  Python_Certification,
  AI_Engineering_Certification,
  Cpp_Certification,
  Backend_Certification,
];
