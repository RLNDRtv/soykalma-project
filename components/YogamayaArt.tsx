"use client";
import { motion } from "framer-motion";

export function LotusDivider() {
  return (
    <section className="relative py-24 md:py-32 px-4 overflow-hidden bg-[#F7F2EA] border-y border-[#18332E]/15 select-none">
      {/* Tipografía monumental de fondo */}
      <div className="relative z-0 max-w-7xl mx-auto flex flex-col items-center justify-center leading-[0.86] text-center pointer-events-none opacity-25">
        <div className="font-serif text-[13vw] md:text-[8.5rem] tracking-tight text-[#18332E] uppercase">RESPIRA · CALMA</div>
        <div className="font-serif italic text-[13vw] md:text-[8.5rem] tracking-tight text-[#C06C47] uppercase">PLAYA CORONADO</div>
        <div className="font-serif text-[13vw] md:text-[8.5rem] tracking-tight text-[#18332E] uppercase">CUERPO · MENTE</div>
      </div>

      {/* Obra fusionada Ganesha + Mandala animada con respiración y halo vivo */}
      <div className="relative z-10 -mt-36 md:-mt-60 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative w-[340px] h-[340px] md:w-[490px] md:h-[490px] flex items-center justify-center"
        >
          {/* Halo de energía sagrada latiendo suavemente */}
          <motion.div
            animate={{ scale: [0.95, 1.07, 0.95], opacity: [0.35, 0.65, 0.35] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-6 rounded-full border border-[#D4A359]/60 shadow-[0_0_60px_rgba(192,108,71,0.18)] pointer-events-none"
          />

          {/* Ilustración fusionada en movimiento vivo */}
          <motion.img
            src="/images/ganesha-mandala.png"
            alt="Ganesha y Mandala Sagrado SoyKalma"
            animate={{ scale: [1, 1.035, 1], y: [-5, 5, -5] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-full h-full object-contain mix-blend-multiply drop-shadow-[0_20px_30px_rgba(24,51,46,0.2)]"
          />
        </motion.div>
      </div>
    </section>
  );
}

export function MysticEyeRain() { return null; }
export function SacredMandalaBg() { return null; }
export function WelcomeRetreatCard({ lang }: { lang: "es" | "en" }) { return null; }
