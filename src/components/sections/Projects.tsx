"use client";

import React from "react";
import { m } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import Image from "next/image";

const projects = [
  {
    id: "01",
    title: "Invoice Sync",
    category: "SaaS Architecture",
    image: "/images/project2.png",
    link: "/case-study/invoice-sync",
    github: "https://github.com/vaibhavcodes-ARC/Invoice-Sync",
    live: "#", 
    tags: ["Node.js", "Redis", "Framer", "PostgreSQL"],
    description: "Enterprise invoicing engine focusing on automated financial workflows and professional PDF generation."
  },
  {
    id: "02",
    title: "Technosphere Prototype",
    category: "Full Stack Design",
    image: "/images/project1.png",
    link: "/case-study/technosphere",
    github: "https://github.com/vaibhavcodes-ARC/Technosphere",
    live: "", 
    tags: ["Next.js", "GSAP", "Tailwind", "Three.js"],
    description: "A high-performance event ecosystem designed with liquid transitions and real-time state management."
  },
  {
    id: "03",
    title: "Job Portal",
    category: "Web Application",
    image: "/images/main1.jpeg",
    link: "/case-study/job-portal",
    github: "https://github.com/vaibhavcodes-ARC/Job-Portal",
    live: "", 
    tags: ["React", "Next.js", "PostgreSQL", "Prisma"],
    description: "Streamlining career opportunities with a modern interface and efficient applicant tracking systems."
  },
  {
    id: "04",
    title: "StudyConnect",
    category: "EdTech Solution",
    image: "/images/extra.jpeg",
    link: "/case-study/studyconnect",
    github: "https://github.com/vaibhavcodes-ARC/StudyConnect",
    live: "https://study-connect-eight.vercel.app/", 
    tags: ["Node.js", "MongoDB", "React", "Express"],
    description: "Streamlining academic resource sharing with a high-performance notes and syllabus management system."
  },
  {
    id: "05",
    title: "Arogyata",
    category: "HealthTech",
    image: "/images/WhatsApp Image 2026-04-23 at 10.23.00 PM.jpeg",
    link: "/case-study/arogyata",
    github: "https://github.com/vaibhavcodes-ARC/Arogyata",
    live: "https://arogyata-final.onrender.com/", 
    tags: ["Python", "Flask", "PostgreSQL", "React"],
    description: "A digital hub for holistic health management, focusing on user-centric wellness tracking."
  },
  {
    id: "06",
    title: "VibeLink",
    category: "Community Platform",
    image: "/images/WhatsApp Image 2026-04-23 at 10.23.01 PM.jpeg",
    link: "/case-study/vibelink",
    github: "https://github.com/vaibhavcodes-ARC/VibeLink",
    live: "https://vercel-client-weld.vercel.app/", 
    tags: ["Next.js", "Socket.io", "Redis", "Framer"],
    description: "A modern social interaction platform built for high concurrency and meaningful digital connections."
  }
];

const ProjectCard = ({ project, index }: { project: (typeof projects)[number]; index: number }) => (
  <m.article
    initial={{ opacity: 0, y: 42 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-120px" }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    className="sticky mx-auto w-[min(1200px,calc(100vw-2rem))] will-change-transform"
    style={{ top: `${96 + Math.min(index, 5) * 14}px`, zIndex: index + 1 }}
  >
    <div className="relative min-h-[42rem] w-full overflow-hidden group rounded-[2.5rem] md:rounded-[4rem] border border-border/50 bg-card shadow-3xl transition-all duration-500 hover:border-primary/30">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 92vw, (max-width: 1280px) 78vw, 1200px"
          className="object-cover transition-transform duration-[1800ms] ease-out grayscale opacity-35 group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:opacity-62"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/62 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/35 to-transparent z-10" />
        <div className="absolute inset-0 backdrop-blur-[3px] group-hover:backdrop-blur-0 transition-all duration-700" />
      </div>

      <div className="relative z-20 flex min-h-[42rem] flex-col justify-center p-8 md:p-20">
        <div className="max-w-2xl">
          <div className="flex gap-3 mb-10 flex-wrap">
            {project.tags.map((tag) => (
              <span key={tag} className="px-5 py-2 rounded-full bg-foreground/5 text-foreground/45 text-[10px] font-black uppercase border border-border/50 backdrop-blur-xl group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/30 transition-all">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <Code2 className="text-black" size={20} />
            </div>
            <p className="text-primary font-black uppercase text-[11px] tracking-[0.5em]">{project.category}</p>
          </div>

          <h3 className="text-[38px] md:text-[58px] font-heading font-semibold text-foreground mb-8 leading-none">
            {project.title}
          </h3>

          <p className="text-foreground/55 text-base md:text-lg leading-relaxed mb-10 max-w-xl font-medium">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a href={project.link} className="btn-premium group/btn flex items-center gap-4 px-8 md:px-10 py-5 bg-foreground text-background rounded-full font-black uppercase tracking-widest text-[11px] hover:bg-primary hover:text-black transition-all shadow-2xl">
              <span className="relative z-10">View Case Study</span>
              <ExternalLink size={20} className="relative z-10 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </a>

            <div className="flex items-center gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-2xl border border-border/50 flex items-center justify-center text-foreground/45 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all group/icon"
                title="View Source on GitHub"
              >
                <FiGithub size={24} className="group-hover/icon:scale-110 transition-transform" />
              </a>

              {project.live && project.live !== "#" ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-8 py-4 rounded-full border border-border/50 text-foreground/45 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all group/live"
                >
                  <span className="text-[10px] font-black uppercase tracking-widest">Live Demo</span>
                  <ExternalLink size={18} className="group-hover/live:scale-110 transition-transform" />
                </a>
              ) : (
                <div className="hidden sm:flex items-center gap-3 px-8 py-4 rounded-full border border-border/20 text-foreground/25 cursor-not-allowed">
                  <span className="text-[10px] font-black uppercase tracking-widest italic">Yet to be published</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-10 right-10 md:top-12 md:right-12 text-6xl md:text-8xl font-heading font-black text-foreground/5 group-hover:text-primary/10 transition-colors pointer-events-none select-none">
        {project.id}
      </div>
    </div>
  </m.article>
);

export default function Projects() {
  return (
    <section id="projects" className="bg-background scroll-mt-32 overflow-visible relative border-t border-border/50 pb-32">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 grain-layer pointer-events-none" />

      <div className="container-fluid pt-40 pb-20 relative z-10">
        <div className="max-w-5xl mb-32">
          <m.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-12 h-[1px] bg-primary" />
            <p className="text-primary font-black uppercase tracking-[0.5em] text-[10px]">
              Works
            </p>
          </m.div>
          <h2 className="text-[32px] md:text-[40px] font-heading font-semibold text-foreground leading-[1.08]">
            Selected <br /> <span className="text-foreground/25 italic">Works.</span>
          </h2>
        </div>
      </div>

      <div className="relative z-0 flex flex-col gap-[18vh] pb-[40vh]">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
