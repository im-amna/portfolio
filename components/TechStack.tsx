"use client";

import { useState, MouseEvent } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Server,
  Wrench,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { techStack } from "@/lib/data";

const icons = {
  Frontend: Code2,
  Backend: Server,
  Databases: Database,
  Tools: Wrench,
  Ai: Sparkles,
};

function TechCard({ children }: { children: React.ReactNode }) {
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={() => setGlow((g) => ({ ...g, active: false }))}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.35 }}
      className="tech-card group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-colors duration-500 hover:border-violet-500/40"
    >
      {/* animated gradient border sweep */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl border-gradient opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* background grid texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] bg-grid" />

      {/* mouse-follow radial glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: glow.active
            ? `radial-gradient(220px circle at ${glow.x}% ${glow.y}%, rgba(59,130,246,0.12), transparent 70%)`
            : undefined,
        }}
      />

      {/* shine sweep on hover */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full overflow-hidden rounded-3xl group-hover:translate-x-0">
        <div className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-[400%]" />
      </div>

      {children}
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section id="skills" className="relative overflow-hidden section-padding">
      {/* Background Glow */}
      <div className="absolute left-0 top-40 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="absolute right-0 bottom-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* animated blurred blobs behind cards */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/4 top-1/3 h-64 w-64 rounded-full bg-violet-500/10 blur-[100px]"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-1/4 bottom-1/4 h-56 w-56 rounded-full bg-cyan-500/10 blur-[100px]"
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="eyebrow">Skills</p>
          <h2 className="mt-3 font-display text-4xl font-bold">
            Technologies
            <span className="text-gradient"> I Use</span>
          </h2>
          <p className="mt-5 max-w-2xl text-white/60 leading-8">
            Modern technologies I use to build scalable, secure and
            production-ready web applications.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {Object.entries(techStack).map(([category, list], index) => {
            const Icon = icons[category as keyof typeof icons];

            return (
              <ScrollReveal key={category} delay={index * 0.08}>
                <TechCard>
                  <div className="absolute -top-16 -right-16 h-36 w-36 rounded-full bg-gradient-to-br from-violet to-cyan opacity-10 blur-3xl" />

                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3,
                    }}
                    className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet to-cyan shadow-glow"
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </motion.div>

                  <h3 className="relative font-display text-xl font-bold text-white">
                    {category}
                  </h3>

                  <div className="relative mt-6 flex flex-wrap gap-3">
                    {list.map((item) => (
                      <motion.div
                        key={item}
                        whileHover={{ scale: 1.06 }}
                        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 transition-colors hover:border-cyan/30"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                        {item}
                      </motion.div>
                    ))}
                  </div>
                </TechCard>
              </ScrollReveal>
            );
          })}

          {/* filler card */}
          <ScrollReveal delay={Object.entries(techStack).length * 0.08}>
            <TechCard>
              <div className="absolute -bottom-16 -left-16 h-36 w-36 rounded-full bg-gradient-to-br from-violet to-cyan opacity-10 blur-3xl" />

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet to-cyan shadow-glow"
              >
                <TrendingUp className="h-7 w-7 text-white" />
              </motion.div>

              <h3 className="relative font-display text-xl font-bold text-white">
                Always Growing
              </h3>

              <p className="relative mt-3 text-sm leading-6 text-white/60">
                Currently deepening my skills in RAG pipelines, agent
                workflows and backend AI architecture as part of my
                internship at FlyRank AI.
              </p>
            </TechCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}