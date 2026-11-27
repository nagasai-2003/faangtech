import { TopBar } from "@/components/sections/TopBar";
import { Hero } from "@/components/sections/Hero";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { PlacementWall } from "@/components/sections/PlacementWall";
import { VideoStories } from "@/components/sections/VideoStories";
import { CeoMessage } from "@/components/sections/CeoMessage";
import { PlacementPath } from "@/components/sections/PlacementPath";
import { PlacementTeam } from "@/components/sections/PlacementTeam";
import { DemoClass } from "@/components/sections/DemoClass";
import { LmsTour } from "@/components/sections/LmsTour";
import { Courses } from "@/components/sections/Courses";
import { CampusTour } from "@/components/sections/CampusTour";
import { Mentors } from "@/components/sections/Mentors";
import { Gallery } from "@/components/sections/Gallery";
import { Reviews } from "@/components/sections/Reviews";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { MobileBar, ExitNudge } from "@/components/sections/Floating";

// Section order follows the attention plan: proof → stories → promise → process → product → place → people → objections → close.
export default function Home() {
  return (
    <>
      <TopBar />
      <main id="top">
        <Hero />
        <LogoStrip />
        <PlacementWall />
        <VideoStories />
        <CeoMessage />
        <PlacementPath />
        <PlacementTeam />
        <DemoClass />
        <LmsTour />
        <Courses />
        <CampusTour />
        <Mentors />
        <Gallery />
        <Reviews />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
      <ExitNudge />
    </>
  );
}
