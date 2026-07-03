"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <p className="eyebrow">Experience</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            Where I&apos;ve been <span className="text-gradient">building</span>
          </h2>
        </ScrollReveal>

        <div className="relative mt-16">
          {/* Glowing vertical line */}
          <div className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px overflow-hidden sm:block">
            <div className="h-full w-full bg-gradient-to-b from-violet via-cyan to-transparent opacity-60" />
            <motion.div
              className="absolute left-0 top-0 h-24 w-px bg-gradient-to-b from-transparent via-cyan to-transparent"
              animate={{ y: ["-10%", "110%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              style={{ boxShadow: "0 0 8px 1px rgba(52,211,153,0.6)" }}
            />
          </div>

          <ol className="flex flex-col gap-8">
            {experience.map((job, i) => (
              <ScrollReveal key={job.id} delay={i * 0.1}>
                <motion.li
                  whileHover="hover"
                  initial="rest"
                  animate="rest"
                  className="relative sm:pl-14"
                >
                  <motion.span
                    variants={{
                      rest: { scale: 1 },
                      hover: { scale: 1.12 },
                    }}
                    transition={{ duration: 0.25 }}
                    className={`absolute left-0 top-7 z-10 hidden h-10 w-10 items-center justify-center rounded-2xl border-2 sm:flex ${
                      job.current
                        ? "border-cyan bg-cyan/10 shadow-glow-cyan"
                        : "border-violet bg-violet/10"
                    }`}
                  >
                    <Briefcase
                      className={`h-4 w-4 ${job.current ? "text-cyan" : "text-violet-200"}`}
                    />
                    {job.current && (
                      <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-ping rounded-full bg-cyan" />
                    )}
                  </motion.span>

                  <motion.div
                    variants={{
                      rest: { y: 0, scale: 1 },
                      hover: { y: -6, scale: 1.01 },
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="glass border-gradient relative overflow-hidden rounded-3xl p-7 sm:p-8"
                  >
                    <motion.div
                      variants={{
                        rest: { opacity: 0 },
                        hover: { opacity: 1 },
                      }}
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan/5 via-transparent to-violet/5"
                    />

                    <div className="relative flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-white">
                          {job.title}
                        </h3>
                        <p className="mt-1 text-sm text-white/50">{job.company}</p>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-cyan">
                        {job.period}
                      </span>
                    </div>

                    <p className="relative mt-4 text-sm leading-6 text-white/60">
                      {job.summary}
                    </p>

                    <ul className="relative mt-5 flex flex-col gap-2.5">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-sm text-white/70">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet" />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                      {job.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60 transition-colors hover:border-cyan/40 hover:text-cyan"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.li>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}