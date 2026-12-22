"use client";
import { motion, useScroll, useTransform } from "framer-motion";

export function SacredMandala({ className = "w-[520px] h-[520px]" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const rings = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <motion.div style={{ rotate }} className={`pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 400 400" className="w-full h-full stroke-current fill-none" xmlns="http://w3.org">
        <circle cx="200" cy="200" r="190" strokeWidth="0.6" strokeDasharray="3 5" />
        <circle cx="200" cy="200" r="150" strokeWidth="0.8" />
        <circle cx="200" cy="200" r="95" strokeWidth="0.6" />
        <circle cx="200" cy="200" r="40" strokeWidth="0.8" />
        {rings.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 200 200)`}>
            <path d="M200 10 C225 75, 225 125, 200 190 C175 125, 175 75, 200 10 Z" strokeWidth="0.6" />
            <circle cx="200" cy="50" r="6" strokeWidth="0.7" />
            <polygon points="200,95 215,130 200,165 185,130" strokeWidth="0.5" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}
