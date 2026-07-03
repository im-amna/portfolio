"use client";

import { useRef, useState, MouseEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Atom, Boxes, Database, FileCode2, Server } from "lucide-react";
import AuroraBackground from "@/components/ui/AuroraBackground";
import MagneticButton from "@/components/ui/MagneticButton";
import TypingText from "@/components/ui/TypingText";
import HeroBottomCards from "@/components/HeroBottomCards";
import DeveloperOrbit from "@/components/ui/DeveloperOrbit";
import dynamic from "next/dynamic";

const ParticleField = dynamic(
  () => import("@/components/ui/ParticleField"),
  {
    ssr: false,
  }
);
const roles = [
  "AI Full Stack Developer",
  "Next.js Developer",
  "Backend AI Engineer",
  "React Developer",
  "MERN Stack Developer",
];

const techChips = [
  { label: "React", icon: Atom, color: "text-cyan" },
  { label: "Next.js", icon: Boxes, color: "text-white" },
  { label: "TypeScript", icon: FileCode2, color: "text-blue-400" },
  { label: "Node.js", icon: Server, color: "text-emerald-400" },
  { label: "PostgreSQL", icon: Database, color: "text-sky-400" },
];

const codeLines = [
  { n: 1, code: <span className="text-white/40">developer.ts</span> },
  { n: 2, code: <></> },
  {
    n: 3,
    code: (
      <>
        <span className="text-violet">const</span> <span className="text-cyan">developer</span> = &#123;
      </>
    ),
  },
  {
    n: 4,
    code: (
      <>
        &nbsp;&nbsp;name: <span className="text-emerald-300">&quot;Amna Naveed&quot;</span>,
      </>
    ),
  },
  {
    n: 5,
    code: (
      <>
        &nbsp;&nbsp;role: <span className="text-emerald-300">&quot;AI Full Stack Developer&quot;</span>,
      </>
    ),
  },
  {
    n: 6,
    code: (
      <>
        &nbsp;&nbsp;passion: <span className="text-emerald-300">&quot;Building impactful</span>
      </>
    ),
  },
  {
    n: 7,
    code: (
      <>
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-300">digital experiences&quot;</span>,
      </>
    ),
  },
  {
    n: 8,
    code: (
      <>
        &nbsp;&nbsp;skills: [<span className="text-emerald-300">&quot;React&quot;</span>,{" "}
        <span className="text-emerald-300">&quot;Next.js&quot;</span>,
      </>
    ),
  },
  {
    n: 9,
    code: (
      <>
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-300">&quot;Node.js&quot;</span>,{" "}
        <span className="text-emerald-300">&quot;TypeScript&quot;</span>]
      </>
    ),
  },
  { n: 10, code: <>&#125;;</> },
];

export default function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = imgRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 8, y: py * -8 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <section id="home" className="relative overflow-hidden pt-40 sm:pt-36 lg:pt-44">
      <AuroraBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 pb-16 sm:px-10 lg:grid-cols-[45%_55%] lg:gap-10 lg:px-20">
        {/* LEFT — 45% */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/5 px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-medium text-emerald-300">
              Available for opportunities
            </span>
          </div>

          <h1 className="font-display text-6xl font-extrabold leading-[0.9] tracking-tight sm:text-7xl">
            <span className="block text-white">AI-Powered</span>
            <span className="text-gradient block">Full Stack Developer</span>
          </h1>

          <p className="mt-5 flex items-center gap-2 font-mono text-sm text-cyan/80">
            <span className="text-white/30">$</span>
            <TypingText words={roles} />
          </p>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/60">
            I build scalable, production-ready web applications with React,
            Next.js, Node.js and clean architecture — using AI tools like
            Claude and Cursor to move faster without cutting corners.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
  <MagneticButton className="rounded-full bg-gradient-to-r from-violet to-cyan shadow-glow">
    <a
      href="#projects"
      className="flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
    >
      View My Work
      <ArrowRight className="h-4 w-4" />
    </a>
  </MagneticButton>

  <MagneticButton className="rounded-full border border-white/15 transition-colors hover:border-cyan/60">
    <a
      href="#contact"
      className="flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
    >
      Contact Me
      <ArrowRight className="h-4 w-4 -rotate-45" />
    </a>
  </MagneticButton>
</div>

          <div className="mt-12">
            <p className="eyebrow mb-4">Tech Stack</p>
            <div className="flex flex-wrap gap-3">
              {techChips.map((chip) => (
                <span
                  key={chip.label}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white/80 transition-colors hover:border-violet/40 hover:bg-white/[0.06]"
                >
                  <chip.icon className={`h-4 w-4 ${chip.color}`} strokeWidth={2} />
                  {chip.label}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT — 55% */}
        <div
          ref={imgRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative mx-auto h-[460px] w-full max-w-lg sm:h-[580px] lg:h-[740px] lg:max-w-none"
          style={{ perspective: "1200px" }}
        >
          <motion.div
            style={{
              transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              transition: "transform 0.2s ease-out",
              transformStyle: "preserve-3d",
            }}
            className="relative h-full w-full"
          >
            {/* subtle premium developer visualization — replaces heavy 3D object */}
            <div aria-hidden className="absolute inset-0 z-0">
              <DeveloperOrbit />
            </div>

            {/* floating blurred particles */}
            <ParticleField count={12} className="z-0" />

            {/* aurora rings behind the image */}
            <div aria-hidden className="absolute inset-0 flex items-center justify-center">
              <div className="h-[85%] w-[85%] rounded-full border border-violet/20 animate-aurora-shift" />
              <div className="absolute h-[65%] w-[65%] rounded-full border border-cyan/20 animate-aurora-shift [animation-delay:2s]" />
            </div>

            {/* stronger ambient glow directly behind the image */}
            <div
              aria-hidden
              className="absolute bottom-0 right-0 z-[5] h-[80%] w-[75%] rounded-full bg-gradient-to-tr from-violet/35 via-cyan/20 to-transparent blur-[70px]"
            />

            {/* code window — glassmorphism upgraded, more breathing room from the image */}
            <motion.div
              style={{ transformStyle: "preserve-3d", transform: "translateZ(40px)" }}
              className="glass-premium border-gradient absolute left-0 top-2 z-20 w-64 rounded-xl p-4 font-mono text-[11px] leading-5 shadow-2xl sm:w-72 lg:top-8 animate-float-slow"
            >
              <div className="mb-3 flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              {codeLines.map((line) => (
                <div key={line.n} className="flex gap-3 text-white/80">
                  <span className="w-3 shrink-0 text-white/25">{line.n}</span>
                  <span>{line.code}</span>
                </div>
              ))}
            </motion.div>

            {/* profile image — anchored bottom-right, more clearance from code window, blended into background */}
            <div className="absolute bottom-0 right-0 z-10 h-[86%] w-[76%] sm:h-[88%] lg:h-[92%] lg:w-[80%]">
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-base via-base/40 to-transparent opacity-70"
              />
              <Image
                src="/images/profile.png"
                alt="Amna Naveed, Full Stack Developer"
                fill
                priority
                className="object-contain object-bottom drop-shadow-[0_30px_80px_rgba(124,58,237,0.4)]"
                sizes="(max-width: 1024px) 90vw, 620px"
              />
            </div>

            {/* floating tech badges — staggered delays, slight cursor parallax via tilt inheritance */}
            <motion.div
              style={{ transform: "translateZ(60px)" }}
              className="glass absolute right-2 top-2 z-20 flex h-14 w-14 animate-float items-center justify-center rounded-2xl shadow-glow [animation-delay:0.5s] lg:right-6 lg:top-6"
            >
              <Atom className="h-6 w-6 text-cyan" strokeWidth={2} />
            </motion.div>
            <motion.div
              style={{ transform: "translateZ(30px)" }}
              className="glass absolute left-0 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 animate-float items-center justify-center rounded-xl text-sm font-bold text-blue-400 shadow-glow [animation-delay:1.4s] lg:left-4"
            >
              TS
            </motion.div>
            <motion.div
              style={{ transform: "translateZ(50px)" }}
              className="glass absolute bottom-24 right-0 z-20 flex h-12 w-12 animate-float items-center justify-center rounded-xl text-sm font-bold text-emerald-400 shadow-glow [animation-delay:2.3s] lg:bottom-32 lg:right-2"
            >
              JS
            </motion.div>
          </motion.div>
        </div>
      </div>

      <HeroBottomCards />
    </section>
  );
}