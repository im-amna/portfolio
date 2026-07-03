"use client";

import { motion } from "framer-motion";

const nodes = [
  { id: "frontend", label: "Frontend" },
  { id: "api", label: "API" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "ai", label: "AI" },
];

export default function AIArchitectureViz() {
  const nodeCount = nodes.length;
  const spacingY = 60;
  const startY = 10;

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 200 300"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <filter id="nodeGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connecting lines */}
        {nodes.slice(0, -1).map((_, i) => {
          const y1 = startY + i * spacingY;
          const y2 = startY + (i + 1) * spacingY;
          return (
            <motion.line
              key={`line-${i}`}
              x1="100"
              y1={y1}
              x2="100"
              y2={y2}
              stroke="url(#lineGrad)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 1.2, delay: i * 0.2, ease: "easeInOut" }}
            />
          );
        })}

        {/* Traveling pulse along the line */}
        {nodes.slice(0, -1).map((_, i) => {
          const y1 = startY + i * spacingY;
          const y2 = startY + (i + 1) * spacingY;
          return (
            <motion.circle
              key={`pulse-${i}`}
              r="2.5"
              fill="#34d399"
              filter="url(#nodeGlow)"
              initial={{ cy: y1, opacity: 0 }}
              animate={{ cy: [y1, y2], opacity: [0, 1, 0] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                delay: i * 0.4 + 1.2,
                ease: "easeInOut",
              }}
              cx="100"
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node, i) => {
          const y = startY + i * spacingY;
          return (
            <g key={node.id}>
              <motion.circle
                cx="100"
                cy={y}
                r="7"
                fill="#0a0f1c"
                stroke={i === nodeCount - 1 ? "#34d399" : "#3b82f6"}
                strokeWidth="1.5"
                filter="url(#nodeGlow)"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
              />
              <motion.circle
                cx="100"
                cy={y}
                r="3"
                fill={i === nodeCount - 1 ? "#34d399" : "#3b82f6"}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
              />
              <motion.text
                x="115"
                y={y + 4}
                fontSize="9"
                fill="rgba(255,255,255,0.65)"
                fontFamily="var(--font-jetbrains-mono)"
                initial={{ opacity: 0, x: 108 }}
                animate={{ opacity: 1, x: 115 }}
                transition={{ duration: 0.5, delay: i * 0.2 + 0.3 }}
              >
                {node.label}
              </motion.text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}