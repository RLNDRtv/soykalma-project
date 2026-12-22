"use client";
import { motion } from "framer-motion";

export function LotusDivider() {
  return (
    <section className="py-16 md:py-24 px-4 overflow-hidden bg-[#F7F2EA] border-y border-[#18332E]/10 select-none">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="max-w-7xl mx-auto flex flex-col items-center justify-center leading-[0.88] text-center"
      >
        <div className="font-serif text-[12vw] md:text-[7.5rem] tracking-tight text-[#18332E]/85 uppercase">
          RESPIRA · CALMA
        </div>
        <div className="font-serif italic text-[12vw] md:text-[7.5rem] tracking-tight text-[#C06C47]/85 uppercase">
          PLAYA CORONADO
        </div>
        <div className="font-serif text-[12vw] md:text-[7.5rem] tracking-tight text-[#18332E]/85 uppercase">
          CUERPO · MENTE
        </div>
      </motion.div>
    </section>
  );
}

export function MysticEyeRain() { return null; }
export function SacredMandalaBg() { return null; }
export function WelcomeRetreatCard({ lang }: { lang: "es" | "en" }) { return null; }
