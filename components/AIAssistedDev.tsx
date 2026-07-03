"use client";

import { motion } from "framer-motion";
import { Bot, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { aiAssisted } from "@/lib/data";

export default function AIAssistedDev() {
  return (
    <section
      id="ai-development"
      className="relative overflow-hidden section-padding"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-violet/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">{aiAssisted.eyebrow}</p>

          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            {aiAssisted.title.replace("Development", "")}
            <span className="text-gradient">Development</span>
          </h2>

          <p className="mt-5 leading-8 text-white/60">
            {aiAssisted.description}
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {aiAssisted.tools.map((tool, index) => (
            <ScrollReveal key={tool.name} delay={index * 0.06}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className="glass border-gradient relative h-full rounded-3xl p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet to-cyan shadow-glow">
                  <Bot className="h-6 w-6 text-white" strokeWidth={2} />
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {tool.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/60">
                  {tool.use}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2} className="mt-10">
          <div className="glass mx-auto flex max-w-3xl items-start gap-4 rounded-2xl border border-white/10 p-6">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
            <p className="text-sm leading-7 text-white/60">
              AI helps me move faster on planning, debugging, documentation
              and code review — but every architecture decision, implementation
              detail, test and deployment is made and owned by me.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
