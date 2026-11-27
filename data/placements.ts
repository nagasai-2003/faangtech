// PLACEMENT WALL
// To add a placed student: copy one line, fill it in, put their photo in /public/students/.
// Only add students who agreed to be shown.
// course / year / degree are optional: add them and the course and year filters appear on the wall.
//
// photo:        "/students/ravi-teja.jpg"   (square, at least 600×600). Leave "" to show initials.
// companyLogo:  "/logos/company.svg"        (optional; otherwise the company name is shown)
// package:      in LPA, e.g. 6.5
// video:        optional YouTube id of a short clip of this student
// offer:        optional image of the offer letter with personal details blurred

export type Course = "Java FS" | "MERN" | "Python" | "DSA" | "AI" | "Cybersecurity";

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

export const placements: Placement[] = [
  { name: "Hamsini", photo: "/students/hamsini.jpg", company: "TCS", companyLogo: "/logos/tcs.jpg", package: 9 },
  { name: "Bhavana", photo: "/students/bhavana.jpg", company: "AutoRABIT", companyLogo: "/logos/autorabbit.png", package: 8 },
  { name: "Bharghavi", photo: "/students/bharghavi.jpg", company: "TCS", companyLogo: "/logos/tcs.jpg", package: 7 },
  { name: "Kavya", photo: "/students/kavya.jpg", company: "Infosys", companyLogo: "/logos/infosys.png", package: 7 },
  { name: "Ajay K", photo: "/students/ajay-k.jpg", company: "Genesys Info X", companyLogo: "/logos/genesys-info-x.png", package: 6 },
  { name: "Nitish Pradyul", photo: "/students/nitish-pradyul.jpg", company: "Etupyt", companyLogo: "/logos/etupyt.png", package: 6 },
  { name: "Yamini", photo: "/students/yamini.jpg", company: "Centillion (Osmose)", companyLogo: "/logos/centillion.jpg", package: 6 },
  { name: "Kusuma", photo: "/students/kusuma.jpg", company: "Spectrum Consultancy India", companyLogo: "/logos/spectrum.jpg", package: 6 },
  { name: "Akshay", photo: "/students/akshay.jpg", company: "Signitives", companyLogo: "/logos/signitives.jpg", package: 5 },
  { name: "Manasa", photo: "/students/manasa.jpg", company: "Accenture", companyLogo: "/logos/accenture.jpg", package: 5 },
  { name: "Mythili", photo: "/students/mythili.jpg", company: "KijijiTech", companyLogo: "/logos/kijijitech.jpg", package: 5 },
  { name: "Ajay Kumar", photo: "/students/ajay-kumar.jpg", company: "Cognizant", companyLogo: "/logos/cognizant.jpg", package: 4.2 },
  { name: "Akhila", photo: "/students/akhila.jpg", company: "Cognizant", companyLogo: "/logos/cognizant.jpg", package: 4 },
  { name: "Karthik", photo: "/students/karthik.jpg", company: "Cognizant", companyLogo: "/logos/cognizant.jpg", package: 4 },
  { name: "Pravalika", photo: "/students/pravalika.jpg", company: "Cognizant", companyLogo: "/logos/cognizant.jpg", package: 4 },
  { name: "Varun", photo: "/students/varun.jpg", company: "TCS", companyLogo: "/logos/tcs.jpg", package: 4 },
  { name: "Mani Shankar", photo: "/students/mani-shankar.jpg", company: "Airtel", companyLogo: "/logos/airtel.png", package: 4 },
  { name: "Hotri", photo: "/students/hotri.jpg", company: "NForceOne", companyLogo: "/logos/nforceone.jpg", package: 3.5 },
  { name: "Nishitha", photo: "/students/nishitha.jpg", company: "CriticalRiver", companyLogo: "/logos/criticalriver.jpg", package: 3 },
  { name: "Vinay Kumar", photo: "/students/vinay-kumar.jpg", company: "Image Infosystems", companyLogo: "/logos/image-infosystems.png", package: 3 },
  { name: "Vignesh", photo: "/students/vignesh.jpg", company: "CriticalRiver", companyLogo: "/logos/criticalriver.jpg", package: 2.5 },
  { name: "Sai Nikhil", photo: "/students/sai-nikhil.jpg", company: "CriticalRiver", companyLogo: "/logos/criticalriver.jpg", package: 2.5 },
  { name: "Raja Mohan", photo: "/students/raja-mohan.jpg", company: "CriticalRiver", companyLogo: "/logos/criticalriver.jpg", package: 2.5 },
  { name: "Narendra J", photo: "/students/narendra-j.jpg", company: "CriticalRiver", companyLogo: "/logos/criticalriver.jpg", package: 2.5 },
  { name: "Madhan Mohan", photo: "/students/madhan-mohan.jpg", company: "CriticalRiver", companyLogo: "/logos/criticalriver.jpg", package: 2.5 },
  { name: "Chinna Babu", photo: "/students/chinna-babu.jpg", company: "CriticalRiver", companyLogo: "/logos/criticalriver.jpg", package: 2.5 },
];
