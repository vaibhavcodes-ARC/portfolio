"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import MagicBento from "@/components/ui/MagicBento";
import { cn } from "@/lib/utils";

const timeline = [
  { year: "May 2026", role: "Summer Intern", company: "Tata Motors", desc: "Collaborating on engineering solutions and process optimization during a specialized summer internship." },
  { year: "April 2026", role: "Hackathon Finalist", company: "HackHorizon AJU", desc: "Recognized for innovative problem-solving and rapid prototyping in a competitive hackathon environment." },
  { year: "March 2026", role: "Tech Team Member", company: "CBNCC", desc: "Driving technical initiatives and managing digital infrastructure for the organization." },
  { year: "2025", role: "Full Stack Developer", company: "Freelance", desc: "Building scalable web applications and delivering custom digital solutions for various clients." },
];

export default function Experience() {
  return (
    <section id="experience" className="py-40 bg-background relative scroll-mt-32">
      <div className="container-fluid">
        
        <div className="flex flex-col gap-32">
          
          {/* Top Section: Skills/Expertise (The Highlight) */}
          <div id="skills" className="w-full scroll-mt-40">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-12 h-[1px] bg-primary" />
              <p className="text-primary font-black uppercase tracking-[0.5em] text-[10px]">
                Capabilities
              </p>
            </motion.div>
            
            <h2 className="text-[32px] md:text-[40px] font-heading font-semibold text-foreground mb-8 leading-[1.08]">
              Technical <br /> <span className="text-foreground/20">Mastery.</span>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10 max-w-2xl text-base md:text-lg font-medium leading-8 text-foreground/52"
            >
              A compact stack map built around product polish: frontend craft, backend reliability,
              deployment discipline, visual systems, and motion that feels deliberate.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <MagicBento
                textAutoHide={false}
                enableStars
                enableSpotlight
                enableBorderGlow
                enableTilt
                enableMagnetism
                clickEffect
                spotlightRadius={320}
                particleCount={10}
                glowColor="210, 245, 36"
              />
            </motion.div>
          </div>

          {/* Bottom Section: Professional Journey */}
          <div className="w-full">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-12 h-[1px] bg-primary" />
              <p className="text-primary font-black uppercase tracking-[0.5em] text-[10px]">
                Experience
              </p>
            </motion.div>
            
            <h2 className="text-[32px] md:text-[40px] font-heading font-semibold text-foreground mb-16 leading-[1.08]">
              Professional <br /> <span className="text-foreground/20">Journey.</span>
            </h2>

            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-8">
                <div className="relative border-l-2 border-border/20 pl-12 md:pl-20 py-4 space-y-24">
                  {/* Glowing Timeline Line */}
                  <div className="absolute left-[-2px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary/20 to-transparent" />

                  {timeline.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 30, filter: "blur(10px)" }}
                      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ 
                        duration: 0.8, 
                        delay: i * 0.15,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                      className="relative group"
                    >
                      {/* Timeline Dot */}
                      <div className={cn(
                        "absolute -left-[63px] md:-left-[91px] top-2 w-6 h-6 rounded-full border-4 border-background transition-all duration-500",
                        i === 0 ? "bg-primary shadow-[0_0_20px_rgba(217,241,53,0.4)]" : "bg-border group-hover:bg-primary/50"
                      )}>
                        {i === 0 && (
                          <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20" />
                        )}
                      </div>
                      
                      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                        <span className={cn(
                          "font-black text-sm tracking-tighter px-4 py-1 rounded-full border border-border/50 transition-colors",
                          i === 0 ? "text-primary border-primary/20 bg-primary/5" : "text-foreground/40"
                        )}>
                          {item.year}
                        </span>
                        {i === 0 && (
                          <span className="text-[10px] font-black uppercase tracking-widest text-primary/60 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            Present
                          </span>
                        )}
                      </div>

                      <h4 className="text-3xl md:text-4xl font-heading font-black text-foreground leading-tight transition-transform group-hover:translate-x-2 duration-500">
                        {item.role} <br />
                        <span className="text-foreground/25 font-bold text-xl md:text-2xl tracking-tight">@ {item.company}</span>
                      </h4>
                      
                      <p className="text-foreground/50 text-sm md:text-lg mt-6 leading-relaxed max-w-xl font-medium">
                        {item.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="lg:col-span-4">
                {/* Handcrafted Status Badge */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="p-12 rounded-[3rem] bg-foreground text-background relative overflow-hidden group shadow-3xl"
                >
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CheckCircle2 size={40} className="text-primary mb-6" />
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-background/40 mb-2">Availability</p>
                  <h5 className="text-2xl font-heading font-semibold">Open for New Projects</h5>
                  <div className="mt-8 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">Live Now</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
