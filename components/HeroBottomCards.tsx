"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Smartphone,
  Rocket,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { heroStats } from "@/lib/data";

const features = [
  {
    icon: Zap,
    title: "Clean Code",
    description:
      "Writing scalable, reusable and maintainable code using modern architecture.",
  },
  {
    icon: Rocket,
    title: "High Performance",
    description:
      "Optimized applications with excellent Lighthouse scores and smooth UX.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Pixel-perfect layouts that work beautifully across every device.",
  },
  {
    icon: ShieldCheck,
    title: "Best Practices",
    description:
      "Accessibility, SEO, clean architecture and modern development standards.",
  },
];

export default function HeroBottomCards() {
  return (
    <section className="relative z-20 -mt-12 mx-auto w-full max-w-[1450px] px-6 lg:px-12 pb-24">

      {/* FEATURE CARDS */}

      <ScrollReveal>
        <div className="grid gap-6 lg:grid-cols-4">

          {features.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{
                duration: .25,
              }}
              className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-2xl
              p-7
              shadow-[0_15px_60px_rgba(0,0,0,.35)]
              "
            >

              {/* glow */}

              <div
                className="
                absolute
                inset-0
                opacity-0
                group-hover:opacity-100
                transition
                duration-500
                bg-gradient-to-br
                from-violet-500/10
                via-cyan-400/10
                to-transparent
                "
              />

              {/* icon */}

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
                <item.icon className="h-7 w-7 text-white" />
              </div>

              <div className="flex items-center justify-between">

                <h3 className="font-display text-xl font-bold text-white">
                  {item.title}
                </h3>

                <ArrowUpRight
                  className="
                  h-5
                  w-5
                  text-white/30
                  transition
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                  group-hover:text-cyan-400
                  "
                />

              </div>

              <p className="mt-4 leading-7 text-white/60">
                {item.description}
              </p>

              <div
                className="
                absolute
                bottom-0
                left-0
                h-1
                w-0
                bg-gradient-to-r
                from-violet-500
                to-cyan-400
                transition-all
                duration-500
                group-hover:w-full
                "
              />

            </motion.div>
          ))}

        </div>
      </ScrollReveal>

      {/* STATS */}

      <ScrollReveal delay={0.15} className="mt-8">

        <div
          className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.04]
          backdrop-blur-2xl
          p-8
          shadow-[0_15px_60px_rgba(0,0,0,.35)]
          "
        >

          <div className="grid gap-8 grid-cols-2 lg:grid-cols-4">

            {heroStats.map((stat) => (

              <motion.div
                key={stat.label}
                whileHover={{
                  y: -6,
                }}
                className="
                rounded-2xl
                border
                border-white/5
                bg-white/[0.03]
                p-6
                text-center
                transition
                hover:border-violet-500/30
                hover:bg-white/[0.05]
                "
              >

                <h2
                  className="
                  bg-gradient-to-r
                  from-violet-400
                  via-cyan-300
                  to-white
                  bg-clip-text
                  text-5xl
                  font-black
                  text-transparent
                  "
                >
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                  />
                </h2>

                <p className="mt-3 text-sm tracking-wide uppercase text-white/55">
                  {stat.label}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </ScrollReveal>

    </section>
  );
}