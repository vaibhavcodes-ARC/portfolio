"use client";

import { m } from "framer-motion";
import { Zap, Code, Globe, Cpu, Sparkles } from "lucide-react";

const BentoCard = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <m.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ y: -10, boxShadow: "0 40px 80px -20px hsl(var(--primary) / 0.18)" }}
    className={cn(
      "bg-card p-10 rounded-[3rem] border border-border/50 transition-all duration-500 group relative overflow-hidden shine-effect",
      className
    )}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    <div className="relative z-10 h-full">{children}</div>
  </m.div>
);

import { cn } from "@/lib/utils";
import TiltedCard from "@/components/ui/TiltedCard";

export default function About() {
  return (
    <section id="about" className="py-40 bg-background relative overflow-hidden">
      {/* Decorative background text */}
      <div className="absolute top-0 left-0 text-[20vw] font-black text-foreground/[0.02] select-none pointer-events-none -translate-x-1/4 -translate-y-1/4">
        STORY
      </div>

      <div className="container-fluid">
        {/* Asymmetrical Header */}
        <div className="mb-24 grid lg:grid-cols-12">
          <div className="lg:col-span-8">
            <m.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-12 h-[1px] bg-primary" />
              <p className="text-primary font-black uppercase tracking-[0.5em] text-[10px]">
                About Me
              </p>
            </m.div>
            <h2 className="text-[32px] md:text-[40px] font-heading font-semibold text-foreground leading-[1.08] text-balance">
              Transforming <span className="text-primary">ideas</span> into <br />
              <span className="text-foreground/20">unforgettable</span> products.
            </h2>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Large Hero Card */}
          <BentoCard className="md:col-span-8 min-h-[440px] flex flex-col justify-between">
            <div className="max-w-2xl">
              <Sparkles className="text-primary mb-8" size={32} />
              <p className="text-xl md:text-[28px] font-medium leading-tight text-foreground/90">
                I specialize in high-end design engineering, 
                blending <span className="text-primary font-black italic underline decoration-primary/30 underline-offset-8">creative vision</span> with 
                technical excellence. Every project is a unique artifact, handcrafted with precision.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 mt-12">
              {["User Experience", "Interface Design", "System Architecture"].map((tag, i) => (
                <span key={i} className="px-6 py-2.5 rounded-full bg-foreground/5 border border-border text-[10px] font-black uppercase tracking-widest text-foreground/40 group-hover:text-primary transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* Core Focus Card */}
          <BentoCard className="md:col-span-4 bg-primary flex flex-col justify-between items-start group">
            <div className="w-16 h-16 rounded-3xl bg-black/10 flex items-center justify-center">
              <Zap size={32} className="text-black" />
            </div>
            <div>
              <span className="text-8xl font-heading font-black text-black tracking-tighter leading-none block mb-2">04+</span>
              <p className="text-black font-black uppercase tracking-[0.3em] text-[11px] opacity-60">Years in the field</p>
            </div>
          </BentoCard>

          {/* Process/Tools Card */}
          <BentoCard className="md:col-span-4 flex flex-col gap-10">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center"><Code size={24} className="text-primary" /></div>
              <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center"><Cpu size={24} className="text-primary" /></div>
            </div>
            <div>
              <h4 className="text-2xl font-heading font-black text-foreground mb-4">Handcrafted Stack</h4>
              <p className="text-foreground/40 text-sm leading-relaxed font-medium">
                Leveraging Next.js, Framer Motion, and GSAP to build fluid, high-performance interfaces.
              </p>
            </div>
          </BentoCard>

          {/* Tilted Card Integration */}
          <div className="md:col-span-5 h-[300px]">
            <TiltedCard
              imageSrc="/workspace.png"
              altText="Creative Workspace"
              containerHeight="300px"
              imageHeight="300px"
              rotateAmplitude={12}
              scaleOnHover={1.05}
              showTooltip={false}
              displayOverlayContent={true}
              overlayContent={
                <div className="w-full h-full p-8 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent rounded-[3rem]">
                  <div className="glass-dark p-6 rounded-2xl border border-white/10 backdrop-blur-md">
                    <h4 className="text-primary font-heading font-black text-xl mb-1">Creative Developer</h4>
                    <p className="text-white/60 text-xs font-medium uppercase tracking-widest">Building immersive interfaces</p>
                  </div>
                </div>
              }
            />
          </div>

          {/* Small Metrics Card */}
          <BentoCard className="md:col-span-3 bg-foreground border-none flex flex-col justify-center items-center text-center group">
            <m.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="text-6xl font-heading font-black text-background tracking-tighter mb-2"
            >
              15+
            </m.div>
            <p className="text-background/40 font-black uppercase tracking-[0.2em] text-[10px]">Total Projects</p>
          </BentoCard>

        </div>
      </div>
    </section>
  );
}
