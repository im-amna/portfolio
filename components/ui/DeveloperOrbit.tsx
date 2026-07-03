"use client";

import { motion } from "framer-motion";

export default function DeveloperOrbit() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {/* soft light beams */}
      <motion.div
        className="absolute h-[140%] w-[3px] origin-center bg-gradient-to-b from-transparent via-cyan/25 to-transparent"
        style={{ rotate: 15 }}
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute h-[130%] w-[2px] origin-center bg-gradient-to-b from-transparent via-violet/20 to-transparent"
        style={{ rotate: -20 }}
        animate={{ opacity: [0.5, 0.15, 0.5] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* orbiting gradient rings */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute h-[75%] w-[75%] opacity-70"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <linearGradient id="ring1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle
          cx="200"
          cy="200"
          r="170"
          fill="none"
          stroke="url(#ring1)"
          strokeWidth="1.5"
          strokeDasharray="8 14"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 400 400"
        className="absolute h-[55%] w-[55%] opacity-60"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <linearGradient id="ring2" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle
          cx="200"
          cy="200"
          r="150"
          fill="none"
          stroke="url(#ring2)"
          strokeWidth="1"
          strokeDasharray="2 10"
        />
      </motion.svg>

      {/* pulsing core */}
      <motion.div
        className="absolute h-3 w-3 rounded-full bg-cyan"
        style={{ boxShadow: "0 0 20px 4px rgba(52,211,153,0.5)" }}
        animate={{ scale: [1, 1.6, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}