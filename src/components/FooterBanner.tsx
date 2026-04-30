"use client";

import { m } from "framer-motion";

const items = [
  "React",
  "Next.js",
  "TypeScript",
  "Framer Motion",
  "Design Systems",
  "Node.js",
  "MongoDB",
  "Performance",
];

export default function FooterBanner() {
  return (
    <div className="py-16 overflow-hidden border-t border-border bg-background relative z-10">
      <m.div
        animate={{ x: [0, -900] }}
        transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
        style={{ willChange: "transform" }}
        className="flex whitespace-nowrap gap-16 items-center"
      >
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-8">
            <span className="text-[40px] md:text-[64px] font-heading font-semibold text-foreground/10">
              {item}
            </span>
            <div className="w-3 h-3 rounded-full bg-primary/40" />
          </div>
        ))}
      </m.div>

      <div className="container-fluid pt-20 pb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="max-w-md">
          <m.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 w-12 h-12 rounded-full overflow-hidden shadow-[0_0_24px_rgba(217,255,0,0.3)]"
          >
            <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
          </m.div>
          <h2 className="text-[32px] md:text-[40px] font-heading font-semibold leading-[1.08] mb-6">
            Let&apos;s build something <br />
            <span className="text-primary">remarkable</span> together.
          </h2>
          <p className="text-foreground/45 text-sm font-medium">
            Currently accepting new projects and collaborations for 2026.
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-4">
          <a
            href="mailto:vaibhavsingh9301@gmail.com"
            aria-label="Email Vaibhav Singh at vaibhavsingh9301@gmail.com"
            className="text-xl md:text-2xl font-heading font-semibold underline decoration-primary underline-offset-8 hover:text-primary transition-colors"
          >
            vaibhavsingh9301@gmail.com
          </a>
          <p className="text-[10px] font-black uppercase tracking-widest text-foreground/25">
            (c) 2026 Vaibhav Singh - All Rights Reserved
          </p>
        </div>
      </div>
    </div>
  );
}
