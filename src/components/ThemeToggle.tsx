"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    queueMicrotask(() => setMounted(true));
  }, []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative flex items-center rounded-full border border-border/60 bg-background/60 p-1 text-foreground shadow-[inset_0_1px_0_hsl(var(--foreground)/0.08)] backdrop-blur-md transition-colors hover:bg-foreground/10 dark:bg-foreground/8 w-14 h-8"
      aria-label="Toggle theme"
    >
      <motion.div
        animate={{ x: theme === "dark" ? 24 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="z-10 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-[0_8px_20px_hsl(var(--primary)/0.28)]"
      >
        {theme === "dark" ? (
          <Moon size={14} className="text-black" />
        ) : (
          <Sun size={14} className="text-black" />
        )}
      </motion.div>
      <div className="absolute inset-0 flex justify-between px-2 items-center text-foreground/45">
        <Sun size={12} className={theme === "light" ? "invisible" : ""} />
        <Moon size={12} className={theme === "dark" ? "invisible" : ""} />
      </div>
    </button>
  );
}
