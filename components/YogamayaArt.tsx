"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";

export function LotusDivider() {
  return (
    <div className="py-12 flex flex-col items-center justify-center overflow-hidden">
      <motion.svg
        width="120"
        height="72"
        viewBox="0 0 120 72"
        fill="none"
        xmlns="http://w3.org"
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-[#C06C47]"
      >
        {/* Pétalo central */}
        <motion.path
          d="M60 10C50 28 50 48 60 62C70 48 70 28 60 10Z"
          stroke="currentColor"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.5 }}
        />
        {/* Pétalos laterales internos */}
        <motion.path
          d="M60 62C42 52 34 34 38 18C48 26 56 42 60 62Z"
          stroke="currentColor"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.2 }}
        />
        <motion.path
          d="M60 62C78 52 86 34 82 18C72 26 64 42 60 62Z"
          stroke="currentColor"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.2 }}
        />
        {/* Pétalos externos */}
        <motion.path
          d="M60 62C32 60 16 46 16 30C30 34 46 46 60 62Z"
          stroke="currentColor"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.35 }}
        />
        <motion.path
          d="M60 62C88 60 104 46 104 30C90 34 74 46 60 62Z"
          stroke="currentColor"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.35 }}
        />
        {/* Onda inferior */}
        <motion.path
          d="M12 66C36 62 84 62 108 66"
          stroke="#18332E"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </motion.svg>
    </div>
  );
}

export function SacredMandalaBg() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      className="pointer-events-none select-none fixed -top-32 -right-32 z-0 opacity-[0.06] text-[#18332E]"
      aria-hidden="true"
    >
      <svg width="520" height="520" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="74" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="52" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 4" />
        <polygon points="100,12 176,144 24,144" stroke="currentColor" strokeWidth="0.7" />
        <polygon points="100,188 176,56 24,56" stroke="currentColor" strokeWidth="0.7" />
      </svg>
    </motion.div>
  );
}

export function WelcomeRetreatCard({ lang }: { lang: "es" | "en" }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.7 }}
      className="fixed bottom-6 left-6 z-40 max-w-[270px] rounded-2xl bg-[#F7F2EA]/95 backdrop-blur-md border border-[#C06C47]/40 p-4 shadow-2xl text-[#18332E]"
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Cerrar"
        className="absolute top-2.5 right-2.5 text-[#18332E]/50 hover:text-[#18332E]"
      >
        <X className="w-4 h-4" />
      </button>
      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C06C47]">
        <Sparkles className="w-3.5 h-3.5" />
        <span>{lang === "es" ? "CORONADO · 6:30 AM" : "CORONADO · 6:30 AM"}</span>
      </div>
      <p className="font-serif text-lg leading-snug mt-1">
        {lang === "es" ? "Tu primera sesión frente al Pacífico" : "Your first session by the Pacific"}
      </p>
      <p className="text-xs text-[#18332E]/75 mt-1 leading-relaxed">
        {lang === "es"
          ? "Cupos íntimos en playa o modalidad 1:1 personalizada."
          : "Intimate beach groups or private 1:1 sessions."}
      </p>
      <a
        href="https://wa.me"
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-block text-xs font-bold uppercase tracking-wider text-[#C06C47] hover:underline"
      >
        {lang === "es" ? "Reservar cupo →" : "Book your spot →"}
      </a>
    </motion.div>
  );
}

