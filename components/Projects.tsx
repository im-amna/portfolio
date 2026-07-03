"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Star, ExternalLink, Sparkles } from "lucide-react";

import ScrollReveal from "@/components/ui/ScrollReveal";
import TiltCard from "@/components/ui/TiltCard";
import ProjectModal from "@/components/ProjectModal";
import { projects, type Project } from "@/lib/data";

/* Fixed particle field — deterministic so SSR/CSR markup matches */
const PARTICLES = [
  { left: "8%", top: "15%", size: 3, delay: 0 },
  { left: "22%", top: "70%", size: 2, delay: 0.6 },
  { left: "38%", top: "30%", size: 2, delay: 1.2 },
  { left: "55%", top: "80%", size: 3, delay: 0.3 },
  { left: "72%", top: "20%", size: 2, delay: 1.6 },
  { left: "88%", top: "60%", size: 3, delay: 0.9 },
  { left: "95%", top: "12%", size: 2, delay: 2.1 },
  { left: "15%", top: "90%", size: 2, delay: 1.4 },
];

function GradientBorder({
  radius,
  hoverBoost = true,
}: {
  radius: string;
  hoverBoost?: boolean;
}) {
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${radius} opacity-40 ${
        hoverBoost ? "transition-opacity duration-500 group-hover:opacity-100" : ""
      }`}
      style={{
        background:
          "conic-gradient(from 0deg, rgba(124,58,237,0.9), rgba(34,211,238,0.9), rgba(124,58,237,0.9))",
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
    />
  );
}

function ShineSweep() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent transition-transform duration-[1200ms] ease-out group-hover:translate-x-full"
    />
  );
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  const flagship = projects.find((p) => p.flagship);
  const rest = projects.filter((p) => !p.flagship);

  return (
    <section id="projects" className="relative overflow-hidden section-padding">
      {/* ================= Background system ================= */}

      {/* subtle grid, faded at the edges */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 50% at 50% 40%, black 40%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 40%, black 40%, transparent 90%)",
        }}
      />

      {/* blurred gradient blobs */}
      <div className="absolute left-0 top-32 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

      {/* animated ambient radial glow */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-gradient-to-br from-violet-500/10 via-fuchsia-500/5 to-cyan-500/10 blur-[100px]"
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* drifting particles */}
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute rounded-full bg-white/30"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{ y: [0, -14, 0], opacity: [0.15, 0.5, 0.15] }}
          transition={{
            duration: 5 + i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}

      <div className="relative mx-auto max-w-7xl">
        {/* ================= Header ================= */}

        <ScrollReveal>
          <p className="eyebrow flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
            </span>
            Portfolio
          </p>

          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Featured
            <span className="text-gradient"> Work</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
            Building production-ready software with modern architecture,
            AI-assisted workflows and scalable backend systems.
          </p>
        </ScrollReveal>

        {/* ================= Flagship showcase ================= */}

        {flagship && (
          <ScrollReveal delay={0.1}>
            <div className="group/feature relative mt-20">
              {/* ambient glow behind the whole card */}
              <div className="absolute -inset-6 rounded-[48px] bg-gradient-to-r from-violet-600/20 via-fuchsia-500/10 to-cyan-500/20 opacity-60 blur-3xl transition-opacity duration-700 group-hover/feature:opacity-90" />

              <TiltCard
                onClick={() => setActive(flagship)}
                className="group relative cursor-pointer overflow-hidden rounded-[40px] p-[1.5px]"
              >
                <GradientBorder radius="rounded-[40px]" />

                <div className="relative z-10 rounded-[38.5px] border border-white/10 bg-[#0a0d18]/90 backdrop-blur-2xl">
                  <ShineSweep />

                  <div className="grid lg:grid-cols-[1.05fr_1fr]">
                    {/* LEFT */}
                    <div className="relative p-10 sm:p-12 lg:p-16">
                      <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-2">
                        <Star className="h-4 w-4 fill-amber-300 text-amber-300" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                          Featured Project
                        </span>
                      </div>

                      <h3 className="mt-8 font-display text-4xl font-bold leading-tight sm:text-5xl">
                        {flagship.name}
                      </h3>

                      <p className="mt-6 max-w-xl leading-8 text-white/65">
                        {flagship.overview}
                      </p>

                      <div className="mt-9 flex flex-wrap gap-2.5">
                        {flagship.tech.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-200"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-10 flex flex-wrap gap-4">
                        {flagship.github && (
                          <a
                            href={flagship.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition-colors duration-300 hover:bg-white/10"
                          >
                            <Github className="h-4 w-4" />
                            GitHub
                          </a>
                        )}

                        {flagship.live && (
                          <a
                            href={flagship.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="group/btn inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(124,58,237,0.6)] transition-transform duration-300 hover:scale-[1.03]"
                          >
                            Live Demo
                            <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* RIGHT */}
                    <div className="relative flex items-center justify-center p-10 lg:p-12">
                      {/* floating decoration */}
                      <motion.div
                        aria-hidden
                        className="absolute -top-4 right-6 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 backdrop-blur-md"
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                        <span className="text-xs font-medium text-white/70">
                          {flagship.live ? "Live" : "Open Source"}
                        </span>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="relative h-[300px] w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-cyan-500/10 shadow-2xl sm:h-[360px] lg:h-[420px]"
                      >
                        <Image
                          src={flagship.image}
                          alt={flagship.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                      </motion.div>
                    </div>
                  </div>

                  {/* METRICS */}
                  <div className="flex flex-wrap gap-x-12 gap-y-6 border-t border-white/10 px-10 py-8 sm:px-12 lg:px-16">
                    <div>
                      <p className="font-display text-2xl font-bold text-white">
                        {flagship.tech.length}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-wider text-white/45">
                        Technologies
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-white">
                        {flagship.features.length}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-wider text-white/45">
                        Core Features
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-gradient">
                        {flagship.live ? "Deployed" : "Open Source"}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-wider text-white/45">
                        Status
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </ScrollReveal>
        )}

        {/* ================= Project grid ================= */}

        <div className="mt-24 grid gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          {rest.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.08}>
              <div className="group relative h-full transition-transform duration-500 ease-out hover:-translate-y-2">
                {/* soft background glow */}
                <div className="absolute -inset-3 rounded-[34px] bg-gradient-to-br from-violet-600/15 to-cyan-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                <TiltCard
                  onClick={() => setActive(project)}
                  className="relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[28px] p-[1px] shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-20px_rgba(124,58,237,0.35)]"
                >
                  <GradientBorder radius="rounded-[28px]" />

                  <div className="relative z-10 flex h-full flex-col rounded-[27px] border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl">
                    <ShineSweep />

                    <div className="relative mb-5 h-52 overflow-hidden rounded-2xl">
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </div>

                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-2xl font-bold">
                        {project.name}
                      </h3>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 group-hover:border-cyan-400/40 group-hover:bg-cyan-400/10">
                        <ArrowUpRight className="h-4 w-4 text-cyan-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>

                    <p className="mt-4 leading-7 text-white/60">
                      {project.tagline}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70"
                        >
                          <span className="h-1 w-1 rounded-full bg-cyan-400/70" />
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-7">
                      <div className="flex items-center justify-between border-t border-white/10 pt-6">
                        {project.live ? (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-sm font-semibold text-cyan-400 transition-colors hover:text-cyan-300"
                          >
                            Live Demo
                          </a>
                        ) : (
                          <span className="text-sm text-white/40">
                            GitHub Project
                          </span>
                        )}

                        {(project.github ||
                          project.githubFrontend ||
                          project.githubBackend) && (
                          <Github className="h-5 w-5 text-white/40 transition-colors group-hover:text-white/70" />
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}