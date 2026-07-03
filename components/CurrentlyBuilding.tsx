"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AIArchitectureViz from "@/components/ui/AIArchitectureViz";
import { upcomingProject } from "@/lib/data";

export default function CurrentlyBuilding() {
  return (
    <section className="relative overflow-hidden section-padding !pt-0">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-10">
          <p className="eyebrow">In Progress</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            What I&apos;m <span className="text-gradient">Building Now</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="glass border-gradient relative overflow-hidden rounded-3xl p-8 sm:p-10"
          >
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-to-br from-violet/25 to-cyan/25 blur-[100px]" />
            <div className="pointer-events-none absolute inset-0 opacity-[0.4] mix-blend-screen">
              <div className="absolute inset-0 animate-aurora bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.12),transparent_50%)]" />
            </div>

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/5 px-4 py-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
                  </span>
                  <span className="text-xs font-medium text-cyan">
                    {upcomingProject.status}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">
                  {upcomingProject.name}
                </h3>

                <p className="mt-2 text-white/50">{upcomingProject.tagline}</p>

                <p className="mt-5 leading-7 text-white/60">
                  {upcomingProject.description}
                </p>
              </div>

              {/* Right column: animated AI architecture visualization */}
              <div className="relative hidden h-[320px] w-[220px] shrink-0 items-center justify-center lg:flex">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet/20 to-cyan/20 blur-3xl" />
                <motion.div
                  className="relative h-full w-full"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <AIArchitectureViz />
                </motion.div>
              </div>
            </div>

            <div className="relative mt-8 flex flex-wrap gap-3">
              {upcomingProject.features.map((feature, i) => (
                <motion.span
                  key={feature}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 transition-colors hover:border-cyan/40 hover:bg-cyan/5"
                >
                  <Sparkles className="h-3.5 w-3.5 text-violet" />
                  {feature}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}