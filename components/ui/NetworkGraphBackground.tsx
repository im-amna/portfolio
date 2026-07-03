"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

const NODE_COUNT = 14;

export default function NetworkGraphBackground({
  className = "",
}: {
  className?: string;
}) {
  const nodes = useMemo(
    () =>
      Array.from({ length: NODE_COUNT }, (_, i) => ({
        id: i,
        x: 10 + Math.random() * 80,
        y: 10 + Math.random() * 80,
        r: 1.5 + Math.random() * 2,
        delay: Math.random() * 4,
      })),
    []
  );

  const edges = useMemo(() => {
    const list: { a: number; b: number }[] = [];
    nodes.forEach((n, i) => {
      const next = nodes[(i + 1) % nodes.length];
      const dist = Math.hypot(n.x - next.x, n.y - next.y);
      if (dist < 45) list.push({ a: i, b: (i + 1) % nodes.length });
      const skip = nodes[(i + 3) % nodes.length];
      const dist2 = Math.hypot(n.x - skip.x, n.y - skip.y);
      if (dist2 < 35) list.push({ a: i, b: (i + 3) % nodes.length });
    });
    return list;
  }, [nodes]);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 opacity-[0.18] ${className}`}
    >
      <motion.svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      >
        {edges.map((e, i) => (
          <motion.line
            key={i}
            x1={nodes[e.a].x}
            y1={nodes[e.a].y}
            x2={nodes[e.b].x}
            y2={nodes[e.b].y}
            stroke="url(#netGrad)"
            strokeWidth="0.15"
            initial={{ opacity: 0.2 }}
            animate={{ opacity: [0.15, 0.5, 0.15] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
          />
        ))}
        <defs>
          <linearGradient id="netGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
        {nodes.map((n) => (
          <motion.circle
            key={n.id}
            cx={n.x}
            cy={n.y}
            r={n.r * 0.3}
            fill="#34d399"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: n.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.svg>
    </div>
  );
}