"use client";
import { motion } from "framer-motion";

export function LotusDivider() {
  return (
    <section className="py-16 md:py-24 px-6 bg-[#F7F2EA] flex flex-col items-center justify-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-72 h-72 md:w-[400px] md:h-[400px] flex items-center justify-center"
      >
        <motion.img
          src="/images/ganesha-mandala.png"
          alt="SoyKalma Mandala"
          animate={{ scale: [1, 1.025, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full object-contain mix-blend-multiply"
        />
      </motion.div>
    </section>
  );
}

export function MysticEyeRain() { return null; }
export function SacredMandalaBg() { return null; }
export function WelcomeRetreatCard({ lang }: { lang: "es" | "en" }) { return null; }
