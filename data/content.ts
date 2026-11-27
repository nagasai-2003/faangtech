// Everything else on the page: companies, video stories, our team, courses, LMS, campus, gallery, reviews, FAQ.

// ---------- Company logo strip ----------
// logo: "/logos/<name>.svg" (or .png on a transparent background). Leave "" to show the name.
export type Company = { name: string; logo: string; students?: number; sample?: boolean };
export const companies: Company[] = [
  { name: "CriticalRiver", logo: "/logos/criticalriver.jpg", students: 7 },
  { name: "Cognizant", logo: "/logos/cognizant.jpg", students: 4 },
  { name: "TCS", logo: "/logos/tcs.jpg", students: 3 },
  { name: "Genesys Info X", logo: "/logos/genesys-info-x.png", students: 1 },
  { name: "Signitives", logo: "/logos/signitives.jpg", students: 1 },
  { name: "AutoRABIT", logo: "/logos/autorabbit.png", students: 1 },
  { name: "NForceOne", logo: "/logos/nforceone.jpg", students: 1 },
  { name: "Infosys", logo: "/logos/infosys.png", students: 1 },
  { name: "Accenture", logo: "/logos/accenture.jpg", students: 1 },
  { name: "Airtel", logo: "/logos/airtel.png", students: 1 },
  { name: "Etupyt", logo: "/logos/etupyt.png", students: 1 },
  { name: "Centillion (Osmose)", logo: "/logos/centillion.jpg", students: 1 },
  { name: "Spectrum Consultancy India", logo: "/logos/spectrum.jpg", students: 1 },
  { name: "Image Infosystems", logo: "/logos/image-infosystems.png", students: 1 },
  { name: "KijijiTech", logo: "/logos/kijijitech.jpg", students: 1 },
];

// ---------- Student video stories (vertical clips) ----------
// Self-hosted: put the .mp4 (540x960, ~1.2 Mbps) and a cover .jpg in /public/videos/, then add a line.
// quote: words the student actually says in the clip. note: one short line under the name.
// youtubeId works too, instead of src.
export type Story = {
  name: string;
  note?: string;
  quote?: string;
  src?: string;
  youtubeId?: string;
  poster: string;
  sample?: boolean;
};
const v = (slug: string) => ({ src: `/videos/review-${slug}.mp4`, poster: `/videos/review-${slug}.jpg` });
export const stories: Story[] = [
  // 1. Nishitha  2. FAANG Tech students  3. Chalapathi College students (trained by FAANG Tech)
  { name: "Nishitha", note: "B.Tech graduate · FAANG Tech", quote: "I completed my B.Tech.", ...v("02-nishita") },
  { name: "Lokesh", note: "FAANG Tech · Placed", quote: "I was able to secure a job.", ...v("04-lokesh") },
  { name: "Madan", note: "FAANG Tech · Java Full Stack", quote: "I wanted to upgrade myself.", ...v("03-madan") },
  { name: "Java Full Stack student", note: "FAANG Tech · Internship", ...v("08-java-student-internship") },
  { name: "Akhila", note: "Chalapathi College & FAANG Tech · EEE", quote: "I'm from EEE background.", ...v("06-akhila") },
  { name: "Chalapathi College student", note: "Chalapathi College & FAANG Tech", quote: "How can we build a logic?", ...v("07-chalapathi-student") },
  { name: "Mallela Keerthi Chandrika", note: "Chalapathi Institute of Engineering", ...v("01-mallela-keerthi-chandrika") },
  { name: "Sai Susitha Rangisetty", note: "Chalapathi College", ...v("05-sai-susitha-rangisetty") },
];

// ---------- Placement assistance ----------
export type Person = { name: string; role: string; photo: string; note?: string; sample?: boolean };

export const assistance = [
  { title: "ATS-ready resume", text: "Rewritten until it clears company filters." },
  { title: "Weekly mock interviews", text: "Technical and HR, with written feedback." },
  { title: "Referrals and drives", text: "Tie-ups with hiring companies and campus drives." },
  { title: "Support until placed", text: "We keep going after the course ends." },
];
export const assistanceFinePrint =
  "Placement assistance means everything below, for every student who completes the course and its assessments.";

// ---------- Our team ----------
// Photos in /public/team/ (portrait, 4:5). group decides which row a person sits in.
export type TeamGroup = "Leadership" | "Trainers" | "Operations & marketing" | "AI research interns" | "Campus ambassadors";
export type Member = Person & { group: TeamGroup };
const t = (slug: string) => `/team/${slug}.jpg`;
export const team: Member[] = [
  { group: "Leadership", name: "Venkat Jillellamudi", role: "Founder", note: "Java · 9+ yrs at JPMorgan", photo: t("venkat-jillellamudi") },
  { group: "Leadership", name: "T. Naga Sai Bhavani Eswar", role: "CEO", photo: t("naga-sai-bhavani-eswar") },
  { group: "Trainers", name: "Kamepalli Narendra", role: "Technical Trainer", photo: t("narendra-kamepalli") },
  { group: "Trainers", name: "Mansur Shaik", role: "Technical Trainer", photo: t("mansur-shaik") },
  { group: "Operations & marketing", name: "Nelapati Aravind", role: "Accountant", photo: t("aravind-nelapati") },
  { group: "Operations & marketing", name: "Origanti Prasanna", role: "Data Analyst", photo: t("prasanna-origanti") },
  { group: "Operations & marketing", name: "Ampavalli Sai Ram", role: "Marketing & Operations Executive", photo: t("sai-ram-ampavalli") },
  { group: "Operations & marketing", name: "Cherukuri Nani", role: "Marketing Executive", photo: t("nani-cherukuri") },
  { group: "AI research interns", name: "Sahithi Rani Vusikonda", role: "AI Intern", photo: t("sahithi-rani-vusikonda") },
  { group: "AI research interns", name: "Korivi Naga Krishnaveni", role: "AI Intern", photo: t("naga-krishnaveni-korivi") },
  { group: "AI research interns", name: "Pasam Poojitha", role: "AI Intern", photo: t("poojitha-pasam") },
  { group: "Campus ambassadors", name: "Baswala Lakshmi Priyanka", role: "Campus Ambassador", photo: t("lakshmi-priyanka-baswala") },
  { group: "Campus ambassadors", name: "Eswaravaka Dhanushya", role: "Campus Ambassador", photo: t("dhanushya-eswaravaka") },
  { group: "Campus ambassadors", name: "Jampala Guru Taruni", role: "Campus Ambassador", photo: t("guru-taruni-jampala") },
  { group: "Campus ambassadors", name: "Morasa Karthik", role: "Campus Ambassador", photo: t("karthik-morasa") },
];

// ---------- Path to placement (vertical timeline) ----------
// image: optional, landscape 4:3 (e.g. 1200x900) in /public/img/path/. Until it's set, a styled panel shows instead.
export type PathStep = { title: string; text: string; detail: string; image?: string };
export const path: PathStep[] = [
  { title: "Free demo + skill check", text: "We find your starting level.", detail: "Sit in a real class, then take a short skill check. You leave knowing where you stand and which course fits you.", image: "/img/path/step-1.jpg" },
  { title: "Live classes", text: "Taught by working engineers.", detail: "Live sessions at our Guntur campus or online. Ask anything in class, and get your doubts cleared the same day.", image: "/img/path/step-2.jpg" },
  { title: "Daily LMS practice", text: "Coding problems, tests, games.", detail: "After every class, practise on our LMS: coding problems, tests and brain games, with your progress tracked.", image: "/img/path/step-3.jpg" },
  { title: "Resume projects", text: "Real apps you can show.", detail: "Build real projects you can demo in an interview and put on your resume and GitHub.", image: "/img/path/step-4.jpg" },
  { title: "Mock interviews", text: "Company-wise preparation.", detail: "Technical and HR mock rounds, prepared company by company, with written feedback after each one.", image: "/img/path/step-5.jpg" },
  { title: "Interviews + offer", text: "Our team lines them up.", detail: "Our placement team lines up drives and referrals, and stays with you until you have an offer letter.", image: "/img/path/step-6.jpg" },
];

// ---------- Courses ----------
export type CourseInfo = { name: string; role: string; duration: string; mode: string; needs: string; learn: string[] };
export const courses: CourseInfo[] = [
  { name: "Java Full Stack", role: "Java backend developer", duration: "5 months", mode: "Campus or online", needs: "Nothing, we start from zero", learn: ["Core Java and OOP", "Spring Boot and REST APIs", "SQL and Hibernate", "React front end", "DSA for interviews", "2 resume projects"] },
  { name: "DSA", role: "Problem solver for product companies", duration: "3 months", mode: "Campus or online", needs: "Any one language", learn: ["Arrays to graphs", "Dynamic programming", "Patterns, not memorising", "700+ CodeArena problems", "Weekly contests", "Company question sets"] },
  { name: "MERN Stack", role: "Full-stack web developer", duration: "5 months", mode: "Campus or online", needs: "HTML and CSS basics", learn: ["MongoDB and Express", "React and Node.js", "Auth and payments", "Real-time apps", "Deploy to the cloud", "2 resume projects"] },
  { name: "Python", role: "Python developer", duration: "4 months", mode: "Campus or online", needs: "Nothing, we start from zero", learn: ["Python from zero", "Automation scripts", "FastAPI back ends", "SQL and pandas", "DSA in Python", "1 resume project"] },
  { name: "AI", role: "AI / ML engineer (junior)", duration: "5 months", mode: "Campus or online", needs: "Python", learn: ["Machine learning", "Deep learning basics", "NLP and LLMs", "RAG and agents", "Model deployment", "1 AI project"] },
  { name: "Cybersecurity", role: "Security analyst (junior)", duration: "4 months", mode: "Campus", needs: "Networking basics", learn: ["Network defence", "Ethical hacking labs", "Web app security", "SOC basics", "Certification prep", "Hands-on labs"] },
];

// ---------- LMS feature tour ----------
// `screen` picks the built-in mock screen. To use a real screenshot instead, set `image: "/img/lms-codearena.png"`.
export type LmsFeature = { title: string; text: string; screen: "code" | "company" | "test" | "readiness" | "dsa" | "speaking"; image?: string };
export const lmsFeatures: LmsFeature[] = [
  { title: "CodeArena", text: "700+ coding problems with a live judge. Write, run and submit in the browser, with hidden test cases like real company tests.", screen: "code" },
  { title: "Company prep packs", text: "Study material, past questions, coding rounds and a mock test for 25 companies, so you prepare for the exact interview.", screen: "company" },
  { title: "Proctored tests", text: "Timed tests with plagiarism checks and screen monitoring, so practice feels like the real online assessment.", screen: "test" },
  { title: "Placement readiness score", text: "One score from your coding, aptitude, communication and test results. The placement team uses it to pick the right interviews for you.", screen: "readiness" },
  { title: "Visual DSA", text: "Watch algorithms run step by step. Sorting, trees and graphs make sense when you can see them move.", screen: "dsa" },
  { title: "English speaking practice", text: "Speak, get scored instantly, and see your level on the CEFR scale from A1 to C2. Interviews need communication as much as code.", screen: "speaking" },
];

// ---------- Campus tour (scroll) ----------
export const campus = [
  { src: "/img/f2.jpg", title: "Reception", alt: "Reception with the FAANG tech lab logo" },
  { src: "/img/f1.jpg", title: "AC classrooms", alt: "Air-conditioned classroom with desks and chairs" },
  { src: "/img/f3.jpg", title: "Live classes, laptops on every desk", alt: "Students in a live class with laptops" },
  { src: "/img/f4.jpg", title: "Our community", alt: "Large group of FAANG Tech Lab students and mentors" },
];

// ---------- Gallery ----------
// Up to 5 photos; the first one is shown large. Entries with an empty src are skipped.
export const gallery = [
  { src: "/img/f4.jpg", caption: "Batch photo" },
  { src: "/img/f3.jpg", caption: "Live class" },
  { src: "/img/f2.jpg", caption: "Campus" },
];

// ---------- Reviews ----------
export const rating = { score: 4.9, count: "300+", sample: true };
export type Review = { text: string; name: string; meta: string; sample?: boolean };
export const reviews: Review[] = [
  { text: "I joined with zero coding. The trainers explained every line, and the mock interviews made the real one feel easy. Placed in my first drive.", name: "Sample student", meta: "Java Full Stack, 2026", sample: true },
  { text: "The LMS is what made the difference. 300 problems in CodeArena before my interview, and the company prep pack had the exact pattern they asked.", name: "Sample student", meta: "DSA + MERN, 2025", sample: true },
  { text: "As a parent I visited the campus first. The placement team called us every month with my son's progress. He is now working in Hyderabad.", name: "Sample parent", meta: "Guntur", sample: true },
];

// ---------- FAQ ----------
export const faq = [
  { q: "I'm from a non-CS branch. Can I still get placed?", a: "Yes. We start from the basics and you'll build real projects before your interviews. (Add one real example of a non-CS student you placed.)" },
  { q: "I have backlogs or a career gap.", a: "Many companies hire with a gap if your skills are strong. We help you explain it in interviews and pick companies that accept your profile." },
  { q: "What does 100% placement assistance include?", a: "Resume building, weekly mock interviews, company-wise preparation, referrals and drives, and support until you're placed, for every student who completes the course and its assessments." },
  { q: "What are the fees? Is EMI available?", a: "Fees depend on the course. EMI and early-bird offers are available. Ask us on WhatsApp for this month's fee sheet." },
  { q: "Online or campus? What are the timings?", a: "Both. Morning and evening batches suit college students, and online students get the same LMS, tests and placement support." },
];
