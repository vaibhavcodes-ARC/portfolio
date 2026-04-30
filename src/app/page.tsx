import dynamic from "next/dynamic";
import { Suspense } from "react";
import Hero from "@/components/sections/Hero";

const About = dynamic(() => import("@/components/sections/About"));
const Experience = dynamic(() => import("@/components/sections/Experience"));
const Projects = dynamic(() => import("@/components/sections/Projects"));
const Contact = dynamic(() => import("@/components/sections/Contact"));
const FooterBanner = dynamic(() => import("@/components/FooterBanner"));

export default function Home() {
  return (
    <main className="bg-background selection:bg-primary selection:text-black">
      <Hero />
      <Suspense fallback={<div className="h-screen w-full bg-background" />}>
        <About />
        <Experience />
        <Projects />
        <Contact />
        <FooterBanner />
      </Suspense>
    </main>
  );
}
