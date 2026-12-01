import type { Metadata } from "next";
import { TalentQuest } from "@/components/talentquest/TalentQuest";
import { tq } from "@/data/talentquest";

// The printed QR code points here: https://faangtechlab.com/talent-quest
export const metadata: Metadata = {
  title: `${tq.name} | Scholarships worth ${tq.scholarshipPool} | FAANG Tech Lab`,
  description: `${tq.tagline}. ${tq.promise} Register now.`,
  alternates: { canonical: "/talent-quest/" },
  openGraph: {
    type: "website",
    url: "/talent-quest/",
    title: `${tq.name}: scholarships worth ${tq.scholarshipPool}`,
    description: `${tq.tagline}. ${tq.promise}`,
    images: [{ url: "/media/img/f4.jpg", width: 1600, height: 1067, alt: "FAANG Tech Lab students" }],
    locale: "en_IN",
  },
};

export default function Page() {
  return <TalentQuest />;
}
