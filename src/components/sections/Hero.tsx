"use client";

import { m } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { FiGithub, FiLinkedin, FiInstagram, FiTwitter } from "react-icons/fi";
import { FaPinterestP } from "react-icons/fa";
import Image from "next/image";

const easeOut = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const child: Variants = {
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: easeOut },
  },
  hidden: {
    opacity: 0.01,
    y: 24,
    filter: "blur(10px)",
  },
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-24 overflow-hidden">
      <div className="absolute inset-0 grain-layer opacity-50 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[62vw] h-full pointer-events-none -z-10">
        <m.div
          animate={{
            scale: [1, 1.08, 1],
            rotate: [0, 4, 0],
            opacity: [0.12, 0.2, 0.12],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[150px]"
        />
        <m.div
          animate={{ y: [0, -18, 0], x: [0, 14, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-24 right-24 h-44 w-44 rounded-full border border-foreground/10 bg-card/40 backdrop-blur-xl"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,hsl(var(--primary)/0.10)_0%,transparent_66%)]" />
      </div>

      <div className="container-fluid grid lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-7">
          <m.div variants={container} initial="hidden" animate="visible">
            <m.div variants={child} className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-foreground/5 border border-border mb-9">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/50">
                Design focused developer
              </span>
            </m.div>

            <m.h1
              variants={child}
              className="text-[56px] md:text-[64px] font-heading font-semibold leading-[0.92] text-foreground mb-8 text-balance"
            >
              Crafting <br />
              <span className="text-primary italic font-light">digital</span> <br />
              products.
            </m.h1>

            <m.p
              variants={child}
              className="text-base md:text-lg text-foreground/60 max-w-2xl font-medium leading-8 mb-12"
            >
              Vaibhav Singh, building high-end interactive experiences with a focus on refined aesthetics and technical precision.
            </m.p>

            <m.div variants={child} className="flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                className="btn-premium group flex items-center gap-4 px-8 py-4 bg-foreground text-background rounded-full font-black uppercase tracking-widest text-[12px] hover:bg-primary hover:text-black shadow-2xl"
              >
                <span className="relative z-10">View Selected Work</span>
                <ArrowUpRight size={20} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>

              <div className="flex items-center gap-3">
                {[
                  { icon: <FiGithub size={20} />, href: "https://github.com/vaibhavcodes-ARC", label: "GitHub Profile" },
                  { icon: <FiLinkedin size={20} />, href: "https://www.linkedin.com/in/vaibhavvvvvv", label: "LinkedIn Profile" },
                  { icon: <FiTwitter size={20} />, href: "https://x.com/_vaibhavvvvvv", label: "Twitter Profile" },
                  { icon: <FiInstagram size={20} />, href: "https://www.instagram.com/_.vaibhavvvvvv/", label: "Instagram Profile" },
                  { icon: <FaPinterestP size={20} />, href: "https://pin.it/1QQGI5jeS", label: "Pinterest Profile" },
                  { icon: <Mail size={20} />, href: "mailto:vaibhavsingh9301@gmail.com", label: "Email Contact" },
                ].map((social, i) => (
                  <m.a
                    key={i}
                    whileHover={{ scale: 1.1, backgroundColor: "hsl(var(--primary) / 0.12)", color: "hsl(var(--primary))" }}
                    href={social.href}
                    aria-label={social.label}
                    className="w-14 h-14 rounded-full border border-border flex items-center justify-center text-foreground/40 transition-all"
                  >
                    {social.icon}
                  </m.a>
                ))}
              </div>
            </m.div>
          </m.div>
        </div>

        <div className="lg:col-span-5 relative hidden lg:block">
          <m.div
            initial={{ opacity: 0.01, x: 50, rotate: -2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.1, duration: 1, ease: easeOut }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-[4rem] -z-10" />
            <div className="relative aspect-[4/5] w-full rounded-[3rem] overflow-hidden border border-border/50 shadow-3xl group">
              <Image
                src="/images/about2.jpeg"
                alt="Vaibhav Singh portrait"
                fill
                sizes="(max-width: 1024px) 0px, 34vw"
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>

            <div className="absolute -bottom-4 -right-4 bg-card/80 backdrop-blur-xl p-6 rounded-3xl border border-border shadow-2xl animate-bounce-slow z-10">
              <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40 mb-2">Based in</p>
              <h2 className="text-sm font-heading font-bold">India, Remote</h2>
            </div>
          </m.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 overflow-hidden py-2">
        <m.div
          animate={{ y: [0, 40, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="w-[1px] h-20 bg-gradient-to-b from-primary to-transparent"
        />
      </div>
    </section>
  );
}
