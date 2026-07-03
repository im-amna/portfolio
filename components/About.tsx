"use client";

import {
  GraduationCap,
  Sparkles,
  Rocket,
  Briefcase,
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { profile, stats } from "@/lib/data";

const highlights = [
  {
    icon: Rocket,
    title: "Scalable Software",
    text: "Building modern web apps with clean architecture, REST APIs and production-grade backend systems.",
  },
  {
    icon: Sparkles,
    title: "AI-First Workflow",
    text: "Using AI tools like Claude and Cursor to plan, debug and ship faster — while every architecture decision stays my own.",
  },
  {
    icon: Briefcase,
    title: "Real Experience",
    text: "Growing as a Backend AI Engineering Intern at FlyRank AI — LLM app development, RAG and AI API integration — while contributing to production open-source codebases.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden section-padding"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-violet/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-cyan/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl">

        <ScrollReveal>
          <p className="eyebrow">About Me</p>

          <h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Turning Ideas into{" "}
            <span className="text-gradient">
              Production-Ready Software
            </span>
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/60">
            A software engineer, not just a student — focused on building
            scalable web apps, clean REST APIs and AI-integrated products
            with a modern, AI-assisted development workflow.
          </p>
        </ScrollReveal>

        {/* ================= GRID ================= */}

        <div className="mt-20 grid gap-14 lg:grid-cols-[1.2fr_.8fr]">

          {/* LEFT */}

          <ScrollReveal>

            <div className="glass rounded-3xl p-8">

              <h3 className="font-display text-2xl font-semibold text-white">
                My Journey
              </h3>

              <p className="mt-6 leading-8 text-white/65">
                {profile.summary}
              </p>

              {/* Education */}

              <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-5">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan to-violet shadow-glow">
                    <GraduationCap className="h-6 w-6 text-white" />
                  </div>

                  <div>

                    <h4 className="font-semibold text-white">
                      Education
                    </h4>

                    <p className="mt-2 text-white/65">
                      {profile.education}
                    </p>

                  </div>

                </div>

              </div>

              {/* Community */}

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet to-cyan shadow-glow">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>

                  <div>

                    <h4 className="font-semibold text-white">
                      Community Leadership
                    </h4>

                    <p className="mt-2 text-white/65">
                      Leading Women in Tech initiatives at Notion UE
                      Lahore while helping students grow through
                      workshops, collaboration and mentorship.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </ScrollReveal>

          {/* RIGHT */}

          <ScrollReveal delay={0.2}>

            <div className="space-y-6">

              {/* Stats */}

              <div className="grid grid-cols-2 gap-5">

                {stats.map((item) => (

                  <motion.div
                    whileHover={{
                      y: -8,
                      scale: 1.03,
                    }}
                    transition={{
                      duration: .25,
                    }}
                    key={item.label}
                    className="glass rounded-3xl p-6 text-center"
                  >

                    <h3 className="font-display text-4xl font-bold text-gradient">

                      <AnimatedCounter
                        value={item.value}
                        suffix={item.suffix}
                      />

                    </h3>

                    <p className="mt-3 text-sm text-white/55">
                      {item.label}
                    </p>

                  </motion.div>

                ))}

              </div>

              {/* Highlights */}

              <div className="glass rounded-3xl p-7">

                <h3 className="font-display text-2xl font-semibold">
                  What I Bring
                </h3>

                <div className="mt-7 space-y-6">

                  {highlights.map((item) => (

                    <motion.div
                      key={item.title}
                      whileHover={{
                        x: 6,
                      }}
                      className="flex gap-4"
                    >

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet to-cyan">

                        <item.icon className="h-6 w-6 text-white" />

                      </div>

                      <div>

                        <h4 className="font-semibold text-white">
                          {item.title}
                        </h4>

                        <p className="mt-1 text-sm leading-7 text-white/60">
                          {item.text}
                        </p>

                      </div>

                    </motion.div>

                  ))}

                </div>

              </div>

            </div>

          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}