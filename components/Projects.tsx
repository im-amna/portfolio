"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Star, ExternalLink } from "lucide-react";

import ScrollReveal from "@/components/ui/ScrollReveal";
import TiltCard from "@/components/ui/TiltCard";
import ProjectModal from "@/components/ProjectModal";
import { projects, type Project } from "@/lib/data";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  const flagship = projects.find((p) => p.flagship);

  const rest = projects.filter((p) => !p.flagship);

  return (
    <section id="projects" className="relative overflow-hidden section-padding">
      {/* Background */}

      <div className="absolute left-0 top-32 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="eyebrow">Portfolio</p>

          <h2 className="mt-3 font-display text-4xl font-bold">
            Featured
            <span className="text-gradient"> Projects</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-white/60">
            Real-world applications built with modern technologies, clean
            architecture and scalable backend systems.
          </p>
        </ScrollReveal>

        {/* ================= Flagship ================= */}

        {flagship && (
          <ScrollReveal delay={0.1}>
            <TiltCard
              onClick={() => setActive(flagship)}
              className="
              group
              mt-16
              cursor-pointer
              overflow-hidden
              rounded-[34px]
              border
              border-white/10
              bg-white/[0.03]
              backdrop-blur-xl
            "
            >
              <div className="grid lg:grid-cols-2">
                {/* LEFT */}

                <div className="p-10 lg:p-14">
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-2">
                    <Star className="h-4 w-4 fill-amber-300 text-amber-300" />

                    <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                      Featured Project
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-5xl font-bold">
                    {flagship.name}
                  </h3>

                  <p className="mt-5 max-w-xl leading-8 text-white/65">
                    {flagship.overview}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {flagship.tech.map((tech) => (
                      <span
                        key={tech}
                        className="
                        rounded-full
                        border
                        border-violet-500/20
                        bg-violet-500/10
                        px-4
                        py-2
                        text-sm
                        text-violet-200
                      "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-10 flex flex-wrap gap-4">
                    {flagship.github && (
                      <a
                        href={flagship.github}
                        target="_blank"
                        onClick={(e) => e.stopPropagation()}
                        className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-white/10
                        bg-white/5
                        px-5
                        py-3
                        text-sm
                        text-white
                        transition
                        hover:bg-white/10
                      "
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    )}

                    {flagship.live && (
                      <a
                        href={flagship.live}
                        target="_blank"
                        onClick={(e) => e.stopPropagation()}
                        className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        bg-gradient-to-r
                        from-violet-600
                        to-cyan-500
                        px-6
                        py-3
                        text-sm
                        font-semibold
                        text-white
                      "
                      >
                        Live Demo
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* RIGHT */}

                <div className="relative flex items-center justify-center p-10">
                  <motion.div
                    whileHover={{
                      scale: 1.03,
                    }}
                    transition={{
                      duration: 0.35,
                    }}
                    className="
                    relative
                    h-[340px]
                    w-full
                    overflow-hidden
                    rounded-3xl
                    border
                    border-white/10
                    bg-gradient-to-br
                    from-violet-500/20
                    to-cyan-500/10
                  "
                  >
                    <Image
                      src={flagship.image}
                      alt={flagship.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </motion.div>
                </div>
              </div>
            </TiltCard>
          </ScrollReveal>
        )}

        {/* ================= Other Projects ================= */}

        <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {rest.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.08}>
              <TiltCard
                onClick={() => setActive(project)}
                className="
                group
                cursor-pointer
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-7
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-violet-500/40
              "
              >
                <div className="relative mb-5 h-52 overflow-hidden rounded-2xl">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold">
                    {project.name}
                  </h3>

                  <ArrowUpRight className="h-5 w-5 text-cyan-400 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>

                <p className="mt-5 leading-7 text-white/60">
                  {project.tagline}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/5 px-3 py-2 text-xs text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      onClick={(e) => e.stopPropagation()}
                      className="text-sm font-semibold text-cyan-400 hover:text-cyan-300"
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
                    <Github className="h-5 w-5 text-white/40" />
                  )}
                </div>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
