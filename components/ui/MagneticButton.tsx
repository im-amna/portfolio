"use client";

import { useRef, useState, ReactNode, MouseEvent } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Wraps any interactive element (a, button) and applies a subtle
 * magnetic-pull hover effect. The child itself remains the real
 * interactive element, so semantics (submit, href, onClick) stay intact.
 */
export default function MagneticButton({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.3, y: y * 0.3 });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: "transform 0.15s ease-out",
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}
