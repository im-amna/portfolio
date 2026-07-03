"use client";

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

export default function TechStack() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden section-padding"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-40 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="absolute right-0 bottom-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl">

        <ScrollReveal>

          <p className="eyebrow">
            Skills
          </p>

          <h2 className="mt-3 font-display text-4xl font-bold">
            Technologies
            <span className="text-gradient"> I Use</span>
          </h2>

          <p className="mt-5 max-w-2xl text-white/60 leading-8">
            Modern technologies I use to build scalable,
            secure and production-ready web applications.
          </p>

        </ScrollReveal>

        <div className="mt-16 grid gap-7 md:grid-cols-2 xl:grid-cols-3">

          {Object.entries(techStack).map(([category, list], index) => {

            const Icon = icons[category as keyof typeof icons];

            return (

              <ScrollReveal
                key={category}
                delay={index * 0.08}
              >

                <motion.div
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                  }}
                  transition={{
                    duration: .35,
                  }}
                  className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  p-7
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  hover:border-violet-500/40
                "
                >
                  {/* Glow */}

                  <div
                    className="
                    absolute
                    -top-16
                    -right-16
                    h-36
                    w-36
                    rounded-full
                    bg-gradient-to-br
                    from-violet
                    to-cyan
                    opacity-10
                    blur-3xl
                  "
                  />

                  {/* Icon */}

                  <div
                    className="
                    mb-6
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-violet
                    to-cyan
                    shadow-glow
                  "
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  <h3 className="font-display text-xl font-bold text-white">
                    {category}
                  </h3>

                  <div className="mt-6 flex flex-wrap gap-3">

                    {list.map((item) => (

                      <motion.div
                        key={item}
                        whileHover={{ scale: 1.06 }}
                        className="
                        flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-white/10
                        bg-white/5
                        px-3
                        py-2
                        text-sm
                        text-white/80
                      "
                      >
                        <Sparkles className="h-3.5 w-3.5 text-cyan-400" />

                        {item}

                      </motion.div>

                    ))}

                  </div>

                </motion.div>

              </ScrollReveal>

            );

          })}

          {/* filler card — keeps the 3x2 grid balanced and adds a growth-mindset note */}
          <ScrollReveal delay={Object.entries(techStack).length * 0.08}>
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.35 }}
              className="
              group
              relative
              flex
              h-full
              flex-col
              justify-center
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-gradient-to-br
              from-violet/10
              to-cyan/10
              p-7
              backdrop-blur-xl
              transition-all
              duration-500
              hover:border-cyan/40
            "
            >
              <div
                className="
                absolute
                -bottom-16
                -left-16
                h-36
                w-36
                rounded-full
                bg-gradient-to-br
                from-violet
                to-cyan
                opacity-10
                blur-3xl
              "
              />

              <div
                className="
                mb-6
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                bg-gradient-to-br
                from-violet
                to-cyan
                shadow-glow
              "
              >
                <TrendingUp className="h-7 w-7 text-white" />
              </div>

              <h3 className="font-display text-xl font-bold text-white">
                Always Growing
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/60">
                Currently deepening my skills in RAG pipelines, agent
                workflows and backend AI architecture as part of my
                internship at FlyRank AI.
              </p>
            </motion.div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}