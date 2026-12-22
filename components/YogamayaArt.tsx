"use client";
import { motion } from "framer-motion";

export function LotusDivider() {
  return (
    <section className="relative py-20 md:py-28 px-6 bg-[#F7F2EA] flex flex-col items-center justify-center overflow-hidden select-none">
      {/* Resplandor ambiental cálido detrás del emblema */}
      <motion.div
        animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-72 h-72 md:w-[440px] md:h-[440px] rounded-full bg-radial from-[#D4A359]/25 via-[#C06C47]/10 to-transparent blur-2xl pointer-events-none"
      />

      {/* Contenedor con máscara radial para disolver los bordes cuadrados por completo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{
          WebkitMaskImage: "radial-gradient(circle, black 54%, transparent 74%)",
          maskImage: "radial-gradient(circle, black 54%, transparent 74%)",
        }}
        className="relative z-10 w-80 h-80 md:w-[480px] md:h-[480px] flex items-center justify-center"
      >
        <motion.img
          src="/images/ganesha-mandala.png"
          alt="SoyKalma Mandala"
          animate={{
            scale: [1, 1.045, 1],
            rotate: [-2.5, 2.5, -2.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-full h-full object-contain mix-blend-multiply contrast-[1.08] brightness-[0.98]"
        />
      </motion.div>
    </section>
  );
}

export function MysticEyeRain() { return null; }
export function SacredMandalaBg() { return null; }
export function WelcomeRetreatCard({ lang }: { lang: "es" | "en" }) { return null; }
