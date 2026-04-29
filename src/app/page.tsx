import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import FooterBanner from "@/components/FooterBanner";

export default function Home() {
  return (
    <main className="bg-background selection:bg-primary selection:text-black">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
      <FooterBanner />
    </main>
  );
}
