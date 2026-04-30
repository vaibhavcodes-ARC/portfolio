"use client";

import { memo, useEffect, useState, useCallback } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import GlassSurface from "@/components/ui/GlassSurface";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { name: "About", href: "#about" },
  { name: "Expertise", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Works", href: "#projects" },
];

const OptionGlass = memo(function OptionGlass({ active }: { active: boolean }) {
  return (
    <AnimatePresence mode="wait">
      {active && (
        <m.span
          layoutId="navbar-option-glass"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ type: "spring", bounce: 0.22, duration: 0.45 }}
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <GlassSurface
            width="100%"
            height="100%"
            borderRadius={999}
            backgroundOpacity={0.16}
            saturation={1.75}
            displace={1.1}
            distortionScale={-135}
            redOffset={7}
            greenOffset={17}
            blueOffset={29}
            brightness={62}
            opacity={0.82}
            blur={9}
            mixBlendMode="screen"
            style={{ position: "absolute", inset: 0 }}
          />
        </m.span>
      )}
    </AnimatePresence>
  );
});

export default memo(function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    
    const listener = () => handleScroll();
    window.addEventListener("scroll", listener, { passive: true });
    return () => window.removeEventListener("scroll", listener);
  }, []);

  const handleNavClick = useCallback((name: string) => {
    setActiveLink(name);
    setIsOpen(false);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-[1000] pointer-events-none flex flex-col items-center pt-6 md:pt-8 px-4 md:px-8">
      <m.nav
        initial={{ opacity: 0, y: -20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "pointer-events-auto relative flex w-[min(94vw,980px)] items-center justify-between gap-4 rounded-full border px-3 py-2 md:gap-8 md:px-5",
          "bg-background/70 text-foreground shadow-[0_24px_70px_rgba(0,0,0,0.10)] backdrop-blur-2xl transition-[background,border-color,box-shadow,color] duration-500",
          "dark:bg-background/45 dark:shadow-[0_24px_80px_rgba(0,0,0,0.42)]",
          scrolled ? "border-border/70" : "border-border/45"
        )}
      >
        <a
          href="#home"
          onClick={() => handleNavClick("Home")}
          onPointerEnter={() => setActiveLink("Home")}
          onPointerLeave={() => setActiveLink("")}
          className="group relative isolate flex items-center gap-2 rounded-full px-2 py-1 text-xl font-heading font-black tracking-tighter"
        >
          <OptionGlass active={activeLink === "Home"} />
          <m.div
            whileHover={{ rotate: 180, scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            className="w-8 h-8 rounded-full overflow-hidden shadow-[0_0_24px_hsl(var(--primary)/0.35)]"
          >
            <img src="/logo.png" alt="V" className="w-full h-full object-cover" />
          </m.div>
          <span className="hidden sm:inline-block text-foreground">Vaibhav</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <li key={link.name} className="relative">
              <a
                href={link.href}
                onPointerEnter={() => setActiveLink(link.name)}
                onPointerLeave={() => setActiveLink("")}
                onFocus={() => setActiveLink(link.name)}
                onBlur={() => setActiveLink("")}
                onClick={() => handleNavClick(link.name)}
                className="group relative isolate block rounded-full px-5 py-2.5 text-[12px] font-black text-foreground/52 hover:text-foreground uppercase tracking-[0.2em] transition-all duration-300 active:scale-95"
              >
                <OptionGlass active={activeLink === link.name} />
                <span className="relative z-10">{link.name}</span>
                <span className="absolute bottom-1 left-5 right-5 z-10 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 md:gap-5">
          <ThemeToggle />

          <m.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-border/55 bg-foreground/6 text-foreground hover:bg-primary hover:text-black transition-colors"
            onClick={() => {
              setActiveLink("Menu");
              setIsOpen((open) => !open);
            }}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </m.button>

          <a
            href="#contact"
            onPointerEnter={() => setActiveLink("Contact")}
            onPointerLeave={() => setActiveLink("")}
            onFocus={() => setActiveLink("Contact")}
            onBlur={() => setActiveLink("")}
            onClick={() => handleNavClick("Contact")}
            className="hidden md:flex btn-premium relative isolate px-7 py-3 rounded-full bg-foreground text-background text-[11px] font-black uppercase tracking-widest hover:bg-primary hover:text-black transition-colors"
          >
            <OptionGlass active={activeLink === "Contact"} />
            <span className="relative z-10">Say Hello</span>
          </a>
        </div>
      </m.nav>

      <AnimatePresence>
        {isOpen && (
          <m.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto absolute top-24 inset-x-4 md:hidden rounded-[34px] border border-border/55 bg-background/72 p-3 shadow-3xl backdrop-blur-2xl dark:bg-background/50"
          >
            <div className="flex w-full flex-col space-y-8 p-5">
              <div className="flex flex-col space-y-3">
                {links.map((link, i) => (
                  <m.a
                    initial={{ opacity: 0, x: -22, filter: "blur(8px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ delay: i * 0.07, ease: "easeOut" }}
                    key={link.name}
                    href={link.href}
                    onPointerEnter={() => setActiveLink(link.name)}
                    onClick={() => handleNavClick(link.name)}
                    className="relative isolate rounded-full px-4 py-3 text-4xl font-heading font-semibold text-foreground/55 hover:text-primary transition-colors"
                  >
                    <OptionGlass active={activeLink === link.name} />
                    <span className="relative z-10">{link.name}</span>
                  </m.a>
                ))}
              </div>
              <m.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.26 }}
                className="pt-7 border-t border-border/30 flex flex-col gap-6"
              >
                <a
                  href="#contact"
                  onClick={() => handleNavClick("Contact")}
                  className="btn-premium relative isolate w-full py-5 rounded-3xl bg-foreground text-background text-center font-black text-sm uppercase tracking-[0.25em] block"
                >
                  <OptionGlass active={activeLink === "Contact"} />
                  <span className="relative z-10">Let&apos;s Talk</span>
                </a>
                <div className="flex justify-center gap-8 text-foreground/45 font-bold uppercase tracking-widest text-[10px]">
                  <span>Instagram</span>
                  <span>Twitter</span>
                  <span>LinkedIn</span>
                </div>
              </m.div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
});
