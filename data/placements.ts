// PLACEMENT WALL
// The list lives in content/placements.json and is edited from the admin panel (faangtechlab.com/admin).
import placementsJson from "@/content/placements.json";
// To add a placed student: copy one line, fill it in, upload their photo to Cloudinary (FAANG_tech/media/students).
// Only add students who agreed to be shown.
// course / year / degree are optional: add them and the course and year filters appear on the wall.
//
// photo:        Cloudinary URL, e.g. "https://res.cloudinary.com/y9l5vj96/image/upload/v…/ravi-teja.jpg"
//               (square, at least 600×600). Leave "" to show initials.
// companyLogo:  Cloudinary URL of the logo (optional; otherwise the company name is shown)
// package:      in LPA, e.g. 6.5
// video:        optional YouTube id of a short clip of this student
// offer:        optional image of the offer letter with personal details blurred

export type Course = "Python FS" | "Java FS" | "Data Analytics" | "Data Science" | "DSA" | "Python Foundations" | "Java Foundations";

export type Placement = {
  name: string;
  photo: string;
  company: string;
  companyLogo?: string;
  package: number;
  course?: Course;
  year?: number;
  degree?: string;
  story?: string;
  video?: string;
  offer?: string;
  sample?: boolean;
};

const raw: unknown = placementsJson.students;
export const placements: Placement[] = (Array.isArray(raw) ? (raw as Placement[]) : []).filter((p) => p.name && p.company && Number(p.package) > 0).map((p) => ({ ...p, package: Number(p.package) }));
