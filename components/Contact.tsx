"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Send, MapPin, Clock, Sparkles, Heart, Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { profile, openTo } from "@/lib/data";

const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "GitHub", value: "github.com/im-amna", href: profile.github, icon: Github },
  { label: "LinkedIn", value: "linkedin.com/in/amnahashmi", href: profile.linkedin, icon: Linkedin },
];

const floatingSparkles = [
  { top: "8%", left: "6%", size: 14, delay: 0 },
  { top: "18%", left: "92%", size: 10, delay: 0.8 },
  { top: "60%", left: "3%", size: 12, delay: 1.6 },
  { top: "78%", left: "95%", size: 16, delay: 0.4 },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* animated mesh gradient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 mesh-gradient" />

      {/* moving blur blobs */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-[36rem] -translate-x-1/2 rounded-full bg-violet/10 blur-[120px]"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan/10 blur-[100px]"
        animate={{ x: [0, -25, 0], y: [0, -15, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      />

      {/* subtle noise texture */}
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      {/* floating sparkles */}
      {floatingSparkles.map((s, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="pointer-events-none absolute text-violet-300/50"
          style={{ top: s.top, left: s.left }}
          animate={{ y: [0, -14, 0], opacity: [0.3, 0.8, 0.3], rotate: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
        >
          <Sparkles size={s.size} />
        </motion.span>
      ))}

      <div className="relative mx-auto max-w-5xl">
        <ScrollReveal className="text-center">
          <p className="eyebrow justify-center">Contact</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            Let&apos;s build something <span className="text-gradient">great together</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/60">
            Open to junior full-stack and backend roles at AI-first teams.
            I usually reply within a day.
          </p>

          <div className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-3">
            {openTo.map((role) => (
              <span
                key={role}
                className="rounded-full border border-violet/30 bg-violet/5 px-4 py-1.5 text-xs font-medium text-violet-200"
              >
                {role}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* LEFT — info card */}
          <ScrollReveal delay={0.1} className="lg:col-span-2">
            <div className="glass-premium border-gradient relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-2xl p-8">
              <div className="flex flex-col gap-4">
                <p className="eyebrow">Get in touch</p>
                {contactLinks.map((link, i) => (
                  <MagneticButton key={link.label} strength={0.2}>
                    <motion.a
                      href={link.href}
                      target={link.label !== "Email" ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 transition-colors hover:border-cyan/30 hover:bg-white/[0.05]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet/20 to-cyan/20 transition-shadow group-hover:shadow-glow-cyan">
                        <link.icon className="h-5 w-5 text-cyan" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="text-xs text-white/40">{link.label}</span>
                        <span className="truncate text-sm text-white/80 transition-colors group-hover:text-white">
                          {link.value}
                        </span>
                      </span>
                    </motion.a>
                  </MagneticButton>
                ))}
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-5">
                <p className="flex items-center gap-2 text-xs text-white/50">
                  <MapPin className="h-3.5 w-3.5 text-violet" />
                  Based in {profile.location} · Remote-friendly
                </p>
                <p className="flex items-center gap-2 text-xs text-white/50">
                  <Clock className="h-3.5 w-3.5 text-violet" />
                  Usually replies within 24 hours
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* RIGHT — form */}
          <ScrollReveal delay={0.2} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="glass-premium border-gradient flex h-full flex-col gap-5 rounded-2xl p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-xs font-medium text-white/50">Your name</span>
                  <input
                    required
                    type="text"
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="rounded-xl border border-white/10 bg-base/60 px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-cyan focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-xs font-medium text-white/50">Your email</span>
                  <input
                    required
                    type="email"
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="rounded-xl border border-white/10 bg-base/60 px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-cyan focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <span className="text-xs font-medium text-white/50">Message</span>
                <textarea
                  required
                  rows={6}
                  placeholder="What are you working on?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="resize-none rounded-xl border border-white/10 bg-base/60 px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-cyan focus:outline-none"
                />
              </label>

              <div className="mt-1 flex min-h-[3.5rem] items-center gap-4">
                <MagneticButton className="rounded-full bg-gradient-to-r from-violet to-cyan p-[1px] shadow-glow">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-2 overflow-hidden rounded-full bg-base px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-transparent"
                  >
                    Send message
                    <motion.span
                      animate={{ x: [0, 4, 0], y: [0, -3, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Send className="h-4 w-4" />
                    </motion.span>
                  </motion.button>
                </MagneticButton>

                <AnimatePresence>
                  {sent && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.6, x: -10 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      className="flex items-center gap-2 text-xs text-emerald-300"
                    >
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1, type: "spring", stiffness: 400, damping: 12 }}
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/20"
                      >
                        <Check className="h-3 w-3 text-emerald-300" />
                      </motion.span>
                      Opening your email client — thanks for reaching out!
                      <motion.span
                        animate={{ scale: [1, 1.25, 1] }}
                        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
                      </motion.span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}