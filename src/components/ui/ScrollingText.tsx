"use client";

import { motion } from "framer-motion";

const items = [
  "Available for freelance",
  "Full Stack Developer",
  "UI/UX Enthusiast",
  "Open to Collaborations",
  "Based in India",
  "Creative Coder",
];

export default function ScrollingText() {
  return (
    <div className="w-full bg-[#050505] py-4 border-y border-white/5 overflow-hidden flex whitespace-nowrap select-none">
      <motion.div
        animate={{ x: ["0%", "-50%"] }} // Flows Left
        transition={{ 
          duration: 25, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex items-center gap-12 px-6 w-max"
      >
        {/* Repeat 4 times to ensure no gaps on wide screens */}
        {[...Array(4)].map((_, setIndex) => (
          <div key={setIndex} className="flex items-center gap-12">
            {items.map((item, i) => (
              <div key={`${setIndex}-${i}`} className="flex items-center gap-12">
                <span className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px]">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-primary/30" />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
