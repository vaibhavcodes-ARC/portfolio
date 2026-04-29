"use client";

import { motion } from "framer-motion";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, 
  SiNodedotjs, SiMongodb, SiFramer, SiFigma 
} from 'react-icons/si';

const techItems = [
  { icon: <SiReact />, name: "React", href: "https://react.dev" },
  { icon: <SiNextdotjs />, name: "Next.js", href: "https://nextjs.org" },
  { icon: <SiTypescript />, name: "TypeScript", href: "https://www.typescriptlang.org" },
  { icon: <SiTailwindcss />, name: "Tailwind", href: "https://tailwindcss.com" },
  { icon: <SiNodedotjs />, name: "Node.js", href: "https://nodejs.org" },
  { icon: <SiMongodb />, name: "MongoDB", href: "https://www.mongodb.com" },
  { icon: <SiFramer />, name: "Framer", href: "https://www.framer.com/motion/" },
  { icon: <SiFigma />, name: "Figma", href: "https://www.figma.com" },
];

export default function TechStackMarquee() {
  return (
    <div className="w-full bg-[#050505] py-4 border-b border-white/5 overflow-hidden flex whitespace-nowrap select-none">
      <motion.div
        animate={{ x: ["-50%", "0%"] }} // Flows Right
        transition={{ 
          duration: 30, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex items-center gap-12 px-6 w-max"
      >
        {/* Repeat 4 times to ensure no gaps on wide screens */}
        {[...Array(4)].map((_, setIndex) => (
          <div key={setIndex} className="flex items-center gap-12">
            {techItems.map((item, i) => (
              <a 
                key={`${setIndex}-${i}`} 
                href={item.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-gray-600 hover:text-primary transition-colors group cursor-pointer"
              >
                <span className="text-xl group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <span className="font-black uppercase tracking-widest text-[10px]">
                  {item.name}
                </span>
              </a>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
