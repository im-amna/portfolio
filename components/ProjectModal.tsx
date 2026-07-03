"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/lib/data";

type Props = {
  project: Project | null;
  onClose: () => void;
};

const caseStudySections: { key: keyof Project; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "problem", label: "Problem" },
  { key: "solution", label: "Solution" },
  { key: "architecture", label: "Architecture" },
  { key: "challenges", label: "Challenges" },
  { key: "lessons", label: "Lessons Learned" },
];

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = project ? "hidden" : "";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/70 p-4 py-10 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} case study`}
        >
          {/* MODAL CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass border-gradient relative w-full max-w-3xl rounded-3xl p-8 sm:p-10"
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-6 top-6 rounded-full border border-white/10 p-2 text-white/60 transition-colors hover:border-cyan hover:text-cyan"
            >
              <X className="h-4 w-4" />
            </button>

            {/* FLAGSHIP BADGE */}
            {project.flagship && (
              <span className="eyebrow mb-3 inline-block">
                ★ Flagship Project
              </span>
            )}

            {/* HERO */}
            <div className="relative mb-8 h-64 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/20 via-[#13192d] to-cyan-500/10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,.15),transparent_40%)]" />

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <h2 className="font-display text-5xl font-bold">
                  {project.name}
                </h2>
                <p className="mt-3 text-white/55">{project.tagline}</p>
              </div>
            </div>

            {/* TITLE */}
            <h3 className="font-display text-3xl font-semibold text-white">
              {project.name}
            </h3>
            <p className="mt-2 text-white/60">{project.tagline}</p>

            {/* TECH STACK */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <div
                  key={t}
                  className="mt-1 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-xs font-bold text-white">
                    ✓
                  </div>
                  {t}
                </div>
              ))}
            </div>

            {/* CASE STUDY */}
            <div className="mt-8 flex flex-col gap-6">
              {caseStudySections.map((section) => {
                const value = project[section.key];
                if (typeof value !== "string") return null;

                return (
                  <div key={section.key}>
                    <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan">
                      {section.label}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {value}
                    </p>
                  </div>
                );
              })}

              {/* FEATURES */}
              <div>
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan">
                  Features
                </h4>

                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li
                      key={f}
                      className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-violet-500/30"
                    >
                      <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-xs font-bold text-white">
                        ✓
                      </div>
                      <span className="text-white/75">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* LINKS */}
            <div className="mt-9 flex flex-wrap gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white hover:border-cyan"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
              )}

              {project.githubFrontend && (
                <a
                  href={project.githubFrontend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white hover:border-cyan"
                >
                  <Github className="h-4 w-4" /> Frontend
                </a>
              )}

              {project.githubBackend && (
                <a
                  href={project.githubBackend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white hover:border-cyan"
                >
                  <Github className="h-4 w-4" /> Backend
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-cyan px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}