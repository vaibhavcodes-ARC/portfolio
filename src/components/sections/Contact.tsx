"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { FiGithub, FiLinkedin, FiInstagram, FiTwitter, FiArrowUpRight } from "react-icons/fi";
import { FaPinterestP } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Frontend Validation
    if (formData.name.length < 2) {
      setStatus("error");
      setErrorMessage("Name must be at least 2 characters long.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    // --- Optimistic UI Execution ---
    // Instantly show success state without waiting for the backend
    setStatus("loading");
    
    // Simulate a tiny delay for UX so the loading spinner flashes for a premium feel
    setTimeout(() => {
      setStatus("success");
      const payload = { ...formData };
      
      // Clear form instantly
      setFormData({ name: "", email: "", message: "" });
      
      // Reset status after 5s
      setTimeout(() => setStatus("idle"), 5000);

      // Execute actual API request in the background
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(err => {
        console.error("Background Contact API Failed:", err);
      });
    }, 400); // 400ms delay for premium feel
  };


  return (
    <section id="contact" className="py-32 bg-[#000000] px-4 md:px-8 flex flex-col items-center overflow-hidden scroll-mt-32">
      <div className="w-full max-w-6xl">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <h2 className="text-[32px] md:text-[40px] font-heading font-semibold text-white leading-[1.08]">
              Let&apos;s <br /> <span className="text-primary">Connect</span>
            </h2>
            <p className="text-gray-400 text-lg mt-4 max-w-md">
              Have an idea? Let&apos;s build it together.
            </p>
          </div>
          <div className="flex flex-col items-end gap-4">
            <div className="flex gap-4 flex-wrap justify-end">
              <a href="https://github.com/vaibhavcodes-ARC" target="_blank" className="w-16 h-16 rounded-2xl bg-[#111111] border border-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all">
                <FiGithub size={24} />
              </a>
              <a href="https://www.linkedin.com/in/vaibhavvvvvv" target="_blank" className="w-16 h-16 rounded-2xl bg-[#111111] border border-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all">
                <FiLinkedin size={24} />
              </a>
              <a href="https://x.com/_vaibhavvvvvv" target="_blank" className="w-16 h-16 rounded-2xl bg-[#111111] border border-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all">
                <FiTwitter size={24} />
              </a>
              <a href="https://www.instagram.com/_.vaibhavvvvvv/" target="_blank" className="w-16 h-16 rounded-2xl bg-[#111111] border border-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all">
                <FiInstagram size={24} />
              </a>
              <a href="https://pin.it/1QQGI5jeS" target="_blank" className="w-16 h-16 rounded-2xl bg-[#111111] border border-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all">
                <FaPinterestP size={24} />
              </a>
            </div>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Follow my journey</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">

          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 space-y-4"
          >
            <div className="bg-[#111111] p-10 rounded-[2.5rem] border border-white/5 h-full flex flex-col justify-between">
              <div className="space-y-12">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-1">Email Me</span>
                    <a href="mailto:vaibhavsingh9301@gmail.com" className="text-lg md:text-xl font-bold text-white hover:text-primary transition-colors break-all">vaibhavsingh9301@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-1">Location</span>
                    <p className="text-xl font-bold text-white">India, Worldwide</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-white/5">
                <h4 className="text-4xl font-black text-gray-800 uppercase tracking-tighter mb-2">Available</h4>
                <p className="text-primary text-sm font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Taking New Projects
                </p>
              </div>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8"
          >
            <form onSubmit={handleSubmit} className="bg-[#111111] p-8 md:p-12 rounded-[2.5rem] border border-white/5 space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all font-bold placeholder:text-gray-700"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all font-bold placeholder:text-gray-700"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">How can I help?</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#1a1a1a] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all font-bold placeholder:text-gray-700 resize-none"
                  placeholder="Tell me about your project or just say hi!"
                />
              </div>

              {status === "success" && (
                <div className="p-4 bg-primary/10 border border-primary/20 text-primary rounded-2xl text-sm font-bold">
                  Thanks for reaching out! I&apos;ve received your message and will get back to you shortly.
                </div>
              )}

              {status === "error" && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl text-sm font-bold">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-6 bg-primary hover:bg-[#c9e032] disabled:opacity-50 text-black rounded-2xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-4 group"
              >
                {status === "loading" ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : (
                  <>
                    <span>Submit Request</span>
                    <FiArrowUpRight size={24} className="group-hover:rotate-45 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
