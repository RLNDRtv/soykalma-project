"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";

export function PranayamaPlayer({ lang }: { lang: "es" | "en" }) {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");

  useEffect(() => {
    if (!active) {
      setPhase("inhale");
      return;
    }
    let mounted = true;
    const cycle = () => {
      if (!mounted) return;
      setPhase("inhale");
      setTimeout(() => {
        if (mounted) setPhase("hold");
      }, 4000);
      setTimeout(() => {
        if (mounted) setPhase("exhale");
      }, 8000);
    };
    cycle();
    const interval = setInterval(cycle, 14000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [active]);

  const t = {
    es: {
      eyebrow: "Un ciclo, aquí",
      title: "Catorce segundos frente al mar, sin salir de la página.",
      inhale: "Inhala",
      hold: "Sostén",
      exhale: "Exhala",
      idle: "4 segundos de entrada, 4 de pausa, 6 de salida.",
      start: "Empezar a respirar",
      stop: "Pausar",
    },
    en: {
      eyebrow: "One cycle, here",
      title: "Fourteen seconds by the water, without leaving the page.",
      inhale: "Inhale",
      hold: "Hold",
      exhale: "Exhale",
      idle: "Four seconds in, four to pause, six to leave.",
      start: "Start breathing",
      stop: "Pause",
    },
  }[lang];

  const scale = !active ? 1 : phase === "inhale" || phase === "hold" ? 1.42 : 0.9;
  const duration = !active ? 0.6 : phase === "inhale" ? 4 : phase === "hold" ? 0.45 : 6;
  const phaseLabel = t[phase];

  return (
    <section className="relative bg-indigo text-paper overflow-hidden">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-24 md:px-10 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <p className="font-deva text-2xl text-[#d7b5a4]">प्राण</p>
          <h2 className="font-serif text-4xl leading-[1.05] md:text-6xl">{t.title}</h2>
          <p className="max-w-md text-base leading-relaxed text-paper/70">{!active ? t.idle : phaseLabel}</p>
          <button
            type="button"
            onClick={() => setActive(!active)}
            aria-pressed={active}
            className="inline-flex items-center gap-3 border border-paper/40 px-6 py-3 text-sm text-paper transition hover:bg-paper hover:text-indigo"
          >
            {active ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {active ? t.stop : t.start}
          </button>
          <p className="text-xs text-paper/45">{t.eyebrow}</p>
        </div>

        <div className="lg:col-span-7 flex h-[22rem] items-center justify-center md:h-[28rem]">
          <motion.div
            animate={{ scale, opacity: active ? 0.55 : 0.28 }}
            transition={{ duration, ease: "easeInOut" }}
            className="absolute h-64 w-64 rounded-full bg-[#6f93a3]/30 blur-3xl"
          />
          <motion.div
            animate={{ scale }}
            transition={{ duration, ease: "easeInOut" }}
            className="relative flex h-56 w-56 items-center justify-center rounded-full border border-paper/50 bg-indigo md:h-72 md:w-72"
          >
            <div className="absolute inset-4 rounded-full border border-paper/15" />
            <span className="font-serif text-4xl italic md:text-5xl">{!active ? "4 · 4 · 6" : phaseLabel}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

