"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";

export function PranayamaPlayer({ lang }: { lang: "es" | "en" }) {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [sec, setSec] = useState(4);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setSec((prev) => {
        if (prev > 1) return prev - 1;
        if (phase === "inhale") { setPhase("hold"); return 4; }
        if (phase === "hold") { setPhase("exhale"); return 6; }
        setActive(false); setPhase("inhale"); return 4;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [active, phase]);

  const label = lang === "es"
    ? (phase === "inhale" ? "Inhala suave" : phase === "hold" ? "Sostén" : "Exhala largo")
    : (phase === "inhale" ? "Inhale softly" : phase === "hold" ? "Hold" : "Exhale slowly");

  return (
    <section className="py-24 px-6 bg-[#EFE7DB] text-[#18332E] border-b border-[#18332E]/10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-6 space-y-6">
          <p className="text-xs font-bold tracking-[0.28em] text-[#C06C47] uppercase">
            {lang === "es" ? "PRANAYAMA · PAUSA CONSCIENTE" : "PRANAYAMA · MINDFUL PAUSE"}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            {lang === "es" ? "Catorce segundos frente al mar, sin salir de la página." : "Fourteen seconds by the sea, right here."}
          </h2>
          <p className="text-base text-[#18332E]/80">
            {lang === "es" ? "4 segundos de entrada, 4 de pausa, 6 de salida." : "4 seconds in, 4 hold, 6 seconds out."}
          </p>
          <div className="flex items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => { setPhase("inhale"); setSec(4); setActive(!active); }}
              className="px-7 py-3.5 rounded-full bg-[#EFE7DB] text-[#18332E] text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 hover:bg-[#C06C47] transition shadow-md"
            >
              {active ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {active ? (lang === "es" ? "Reiniciar" : "Reset") : (lang === "es" ? "Empezar a respirar" : "Start breathing")}
            </button>
            <span className="text-xs text-[#18332E]/60">{lang === "es" ? "Un ciclo, aquí" : "One cycle, here"}</span>
          </div>
        </div>

        <div className="md:col-span-6 flex justify-center">
          <motion.div
            animate={{ scale: active ? (phase === "exhale" ? 0.94 : 1.08) : 1 }}
            transition={{ duration: phase === "exhale" ? 6 : 4, ease: "easeInOut" }}
            className="w-72 h-72 rounded-full bg-[#F7F2EA] border border-[#C06C47]/40 shadow-xl flex flex-col items-center justify-center relative"
          >
            <div className="w-60 h-60 rounded-full border border-[#18332E]/10 flex flex-col items-center justify-center text-center px-6">
              <span className="font-serif italic text-3xl text-[#18332E]">
                {active ? `${label} · ${sec}s` : "4 · 4 · 6"}
              </span>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C06C47] mt-2 font-semibold">
                {lang === "es" ? "Ritmo calma" : "Calm rhythm"}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

