"use client";

import LogoLoop from "./ui/LogoLoop/LogoLoop";
import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiTailwindcss, 
  SiNodedotjs, 
  SiMongodb, 
  SiFramer, 
  SiFigma,
  SiPostgresql,
  SiDocker,
  SiPrisma,
  SiVercel
} from 'react-icons/si';

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com" },
  { node: <SiFramer />, title: "Framer Motion", href: "https://www.framer.com/motion/" },
  { node: <SiFigma />, title: "Figma", href: "https://www.figma.com" },
  { node: <SiPostgresql />, title: "PostgreSQL", href: "https://www.postgresql.org" },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },
  { node: <SiPrisma />, title: "Prisma", href: "https://www.prisma.io" },
  { node: <SiVercel />, title: "Vercel", href: "https://vercel.com" },
];

export default function TechMarquee() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] opacity-[0.03] overflow-hidden flex flex-col justify-around py-20">
      <div className="pointer-events-auto">
        <LogoLoop
          logos={techLogos}
          speed={40}
          direction="left"
          logoHeight={100}
          gap={80}
        />
      </div>
      <div className="pointer-events-auto">
        <LogoLoop
          logos={techLogos}
          speed={30}
          direction="right"
          logoHeight={100}
          gap={80}
        />
      </div>
      <div className="pointer-events-auto">
        <LogoLoop
          logos={techLogos}
          speed={50}
          direction="left"
          logoHeight={100}
          gap={80}
        />
      </div>
    </div>
  );
}
