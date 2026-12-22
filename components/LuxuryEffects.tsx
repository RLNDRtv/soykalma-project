"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function BreathPreloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ y: "-100%", transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] bg-[#07090c] text-paper flex flex-col items-center justify-center gap-8"
        >
          <img src="/images/logo.png" alt="" className="h-24 w-auto" />
          <motion.div
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="w-28 h-28 rounded-full border border-paper/35 flex items-center justify-center"
          >
            <motion.div
              animate={{ scale: [0.65, 1, 0.65], opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="w-3 h-3 rounded-full bg-[#d7b5a4]"
            />
          </motion.div>
          <p className="font-serif italic text-3xl text-paper/90">Inhala</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FilmGrain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] opacity-[0.045] mix-blend-overlay"
      style={{
        backgroundImage: "radial-gradient(#f3eee6 0.6px, transparent 0.6px)",
        backgroundSize: "3px 3px",
      }}
    />
  );
}
