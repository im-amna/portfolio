"use client";

import { motion } from "framer-motion";

export default function AuroraBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Base Background */}
      <div className="absolute inset-0 bg-[#060816]" />

      {/* Purple Glow */}
      <motion.div
        animate={{
          x: [-80, 80, -80],
          y: [-40, 40, -40],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          -left-56
          -top-44
          h-[700px]
          w-[700px]
          rounded-full
          bg-violet-600/30
          blur-[160px]
        "
      />

      {/* Cyan Glow */}
      <motion.div
        animate={{
          x: [60, -60, 60],
          y: [40, -40, 40],
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          -right-56
          top-0
          h-[650px]
          w-[650px]
          rounded-full
          bg-cyan-500/25
          blur-[170px]
        "
      />

      {/* Bottom Blue Glow */}
      <motion.div
        animate={{
          x: [-50, 50, -50],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          bottom-[-250px]
          left-1/2
          h-[700px]
          w-[700px]
          -translate-x-1/2
          rounded-full
          bg-sky-500/20
          blur-[180px]
        "
      />

      {/* Light Rays */}
      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%)]
        "
      />

      {/* Grid */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.08]
          bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)]
          bg-[size:70px_70px]
        "
      />

      {/* Center Spotlight */}
      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,transparent_0%,rgba(6,8,22,.2)_50%,rgba(6,8,22,.9)_100%)]
        "
      />

      {/* Top Fade */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-transparent
          via-transparent
          to-[#060816]
        "
      />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.035] noise" />
    </div>
  );
}