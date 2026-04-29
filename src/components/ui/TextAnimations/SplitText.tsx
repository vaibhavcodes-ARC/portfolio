"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import type { Easing, TargetAndTransition } from "framer-motion";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: Easing | Easing[];
  from?: TargetAndTransition;
  to?: TargetAndTransition;
  onLetterAnimationComplete?: () => void;
}

export default function SplitText({
  text,
  className = "",
  delay = 50,
  duration = 0.8,
  ease = [0.215, 0.61, 0.355, 1] as const,
  from = { opacity: 0, y: 60 },
  to = { opacity: 1, y: 0 },
  onLetterAnimationComplete,
}: SplitTextProps) {
  const letters = useMemo(() => text.split(""), [text]);

  return (
    <span className={`inline-block ${className}`}>
      {letters.map((char, i) => (
        <motion.span
          key={i}
          initial={from}
          animate={to}
          transition={{
            duration: duration,
            delay: (i * delay) / 1000,
            ease: ease,
          }}
          style={{ 
            display: "inline-block", 
            whiteSpace: char === " " ? "pre" : "normal",
            willChange: "transform, opacity"
          }}
          onAnimationComplete={i === letters.length - 1 ? onLetterAnimationComplete : undefined}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}
