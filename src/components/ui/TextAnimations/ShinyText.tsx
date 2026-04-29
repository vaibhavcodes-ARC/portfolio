"use client";

import { motion } from "framer-motion";

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

export default function ShinyText({
  text,
  disabled = false,
  speed = 5,
  className = "",
}: ShinyTextProps) {
  const animationDuration = speed;

  return (
    <span
      className={`relative inline-block overflow-hidden ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(120deg, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 60%)",
        backgroundSize: "200% 100%",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
      }}
    >
      <motion.span
        animate={
          disabled
            ? {}
            : {
                backgroundPosition: ["200% 0", "-200% 0"],
              }
        }
        transition={{
          repeat: Infinity,
          duration: animationDuration,
          ease: "linear",
        }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </span>
  );
}
