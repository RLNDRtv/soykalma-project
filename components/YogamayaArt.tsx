"use client";
import { motion } from "framer-motion";

export function MysticEyeRain() {
  const drops = [
    { left: "8%", delay: 0, dur: 9, size: 22 },
    { left: "22%", delay: 2.5, dur: 11, size: 18 },
    { left: "38%", delay: 1.2, dur: 10, size: 24 },
    { left: "64%", delay: 3.4, dur: 12, size: 20 },
    { left: "79%", delay: 0.8, dur: 9.5, size: 22 },
    { left: "91%", delay: 4.1, dur: 11.5, size: 18 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      {drops.map((d, i) => (
        <motion.div
          key={i}
          style={{ left: d.left }}
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 520, opacity: [0, 0.28, 0.28, 0] }}
          transition={{ duration: d.dur, repeat: Infinity, delay: d.delay, ease: "linear" }}
          className="absolute top-0 text-[#18332E]"
        >
          <svg width={d.size} height={d.size * 1.4} viewBox="0 0 32 46" fill="none">
            {/* Ojo místico / gota */}
            <path
              d="M16 4C9 14 4 21 4 28C4 35 9.4 40 16 40C22.6 40 28 35 28 28C28 21 23 14 16 4Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="#EFE7DB"
              fillOpacity="0.4"
            />
            <path
              d="M7 27C10.5 22.5 21.5 22.5 25 27C21.5 31.5 10.5 31.5 7 27Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="16" cy="27" r="2.8" fill="#C06C47" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function LotusDivider() {
  return (
    <div className="relative py-20 px-6 overflow-hidden bg-[#F7F2EA] border-y border-[#18332E]/10">
      <MysticEyeRain />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center justify-center">
        {/* Ondas concéntricas estilo Yogamaya NYC */}
        <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
          {[1, 2, 3, 4].map((ring) => (
            <motion.div
              key={ring}
              animate={{ scale: [1, 1.05, 1], opacity: [0.18, 0.35, 0.18] }}
              transition={{ duration: 5 + ring, repeat: Infinity, ease: "easeInOut", delay: ring * 0.4 }}
              style={{ width: `${ring * 68}px`, height: `${ring * 68}px` }}
              className="absolute rounded-full border border-[#18332E]/30 pointer-events-none"
            />
          ))}

          {/* Mano y Flor de Loto con volumen, textura de grabado y sombras 3D */}
          <motion.svg
            width="230"
            height="230"
            viewBox="0 0 240 240"
            fill="none"
            xmlns="http://w3.org"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="relative z-10 drop-shadow-[0_14px_24px_rgba(24,51,46,0.16)]"
          >
            <defs>
              <linearGradient id="lotusFront" x1="120" y1="32" x2="120" y2="145" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E6B89C" />
                <stop offset="55%" stopColor="#C06C47" />
                <stop offset="100%" stopColor="#7C3F27" />
              </linearGradient>
              <linearGradient id="lotusBack" x1="120" y1="45" x2="120" y2="145" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EFE7DB" />
                <stop offset="100%" stopColor="#B89B84" />
              </linearGradient>
              <linearGradient id="handGrad" x1="120" y1="135" x2="120" y2="225" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F5EDE1" />
                <stop offset="65%" stopColor="#DFD1BE" />
                <stop offset="100%" stopColor="#B5A38C" />
              </linearGradient>
            </defs>

            {/* Pétalos traseros con sombra */}
            <path
              d="M120 136C82 130 58 106 58 78C82 86 104 106 120 136Z"
              fill="url(#lotusBack)"
              stroke="#18332E"
              strokeWidth="1.5"
            />
            <path
              d="M120 136C158 130 182 106 182 78C158 86 136 106 120 136Z"
              fill="url(#lotusBack)"
              stroke="#18332E"
              strokeWidth="1.5"
            />

            {/* Pétalos medios con volumen 3D */}
            <path
              d="M120 138C92 122 80 92 88 62C104 76 114 104 120 138Z"
              fill="url(#lotusFront)"
              stroke="#18332E"
              strokeWidth="1.5"
            />
            <path
              d="M120 138C148 122 160 92 152 62C136 76 126 104 120 138Z"
              fill="url(#lotusFront)"
              stroke="#18332E"
              strokeWidth="1.5"
            />

            {/* Pétalo central protagonista con nervadura grabada */}
            <path
              d="M120 36C104 66 104 106 120 140C136 106 136 66 120 36Z"
              fill="url(#lotusFront)"
              stroke="#18332E"
              strokeWidth="1.7"
            />
            <path
              d="M120 48V132"
              stroke="#F7F2EA"
              strokeOpacity="0.65"
              strokeWidth="1.1"
              strokeDasharray="2 2"
            />

            {/* Tallo y mano mística estilo grabado Yogamaya */}
            <path d="M120 140V162" stroke="#18332E" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M94 176C94 164 105 158 120 158C135 158 146 164 146 176L142 214C142 220 134 224 120 224C106 224 98 220 98 214L94 176Z"
              fill="url(#handGrad)"
              stroke="#18332E"
              strokeWidth="1.6"
            />
            {/* Líneas de grabado en dedos y palma */}
            <path d="M107 160V188M120 158V192M133 160V188" stroke="#18332E" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M104 198C112 194 128 194 136 198" stroke="#18332E" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="120" cy="206" r="3" fill="#C06C47" />
          </motion.svg>
        </div>
      </div>
    </div>
  );
}

export function SacredMandalaBg() {
  return null;
}

export function WelcomeRetreatCard({ lang }: { lang: "es" | "en" }) {
  return null;
}
