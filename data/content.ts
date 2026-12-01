// Companies, video stories, assistance, team, path, courses, LMS, campus, gallery, reviews, FAQ.
// The values live in content/*.json and are edited from the admin panel (faangtechlab.com/admin).
import companiesJson from "@/content/companies.json";
import storiesJson from "@/content/stories.json";
import assistanceJson from "@/content/assistance.json";
import teamJson from "@/content/team.json";
import pathJson from "@/content/path.json";
import coursesJson from "@/content/courses.json";
import lmsJson from "@/content/lms.json";
import photosJson from "@/content/photos.json";
import reviewsJson from "@/content/reviews.json";
import faqJson from "@/content/faq.json";

const list = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

export type Company = { name: string; logo: string; students?: number; sample?: boolean };
export const companies = list<Company>(companiesJson.companies).filter((c) => c.name);

export type Story = { name: string; note?: string; quote?: string; src?: string; youtubeId?: string; poster: string; sample?: boolean };
export const stories = list<Story>(storiesJson.videos).filter((s) => s.src || s.youtubeId);

export type Person = { name: string; role: string; photo: string; note?: string; sample?: boolean };
export const assistanceText = { badge: assistanceJson.badge ?? "", title: assistanceJson.title ?? "" };
export const assistance = list<{ title: string; text: string }>(assistanceJson.points);
export const assistanceFinePrint = assistanceJson.finePrint ?? "";

export type TeamGroup = "Leadership" | "Trainers" | "Operations & marketing" | "AI research interns" | "Campus ambassadors";
export type Member = Person & { group: TeamGroup };
export const team = list<Member>(teamJson.people).filter((m) => m.name);

export type PathStep = { title: string; text: string; detail: string; image?: string };
export const path = list<PathStep>(pathJson.steps);

export type CourseInfo = { name: string; role: string; duration: string; mode: string; needs: string; learn: string[] };
export const courses = list<CourseInfo>(coursesJson.courses).map((c) => ({ ...c, learn: list<string>(c.learn) }));

export type LmsFeature = { title: string; text: string; screen: "code" | "company" | "test" | "readiness" | "dsa" | "speaking"; image?: string };
export const lmsFeatures = list<LmsFeature>(lmsJson.features);

export const campus = list<{ src: string; title: string; alt: string }>(photosJson.campus).filter((c) => c.src);
export const gallery = list<{ src: string; caption: string }>(photosJson.gallery);

export const rating = { score: 0, count: "", ...(reviewsJson.rating as Partial<{ score: number; count: string; sample: boolean }>) };
export type Review = { text: string; name: string; meta: string; sample?: boolean };
export const reviews = list<Review>(reviewsJson.reviews).filter((r) => r.text);

export const faq = list<{ q: string; a: string }>(faqJson.questions).filter((f) => f.q && f.a);
