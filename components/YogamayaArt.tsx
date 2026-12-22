"use client";
import { motion } from "framer-motion";

export function MysticEyeRain() {
  const drops = [
    { left: "5%", delay: 0, dur: 8, size: 32 },
    { left: "14%", delay: 3.1, dur: 10, size: 26 },
    { left: "24%", delay: 1.4, dur: 9, size: 36 },
    { left: "34%", delay: 4.5, dur: 11, size: 28 },
    { left: "46%", delay: 0.7, dur: 8.5, size: 30 },
    { left: "58%", delay: 2.8, dur: 9.5, size: 34 },
    { left: "69%", delay: 1.1, dur: 10.5, size: 26 },
    { left: "78%", delay: 3.9, dur: 8.8, size: 36 },
    { left: "88%", delay: 2.0, dur: 10.2, size: 30 },
    { left: "95%", delay: 4.8, dur: 9.2, size: 24 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden="true">
      {drops.map((d, i) => (
        <motion.div
          key={i}
          style={{ left: d.left }}
          initial={{ y: -80, opacity: 0, rotate: -4 }}
          animate={{ y: 680, opacity: [0, 0.55, 0.55, 0], rotate: [ -4, 4, -4 ] }}
          transition={{ duration: d.dur, repeat: Infinity, delay: d.delay, ease: "linear" }}
          className="absolute top-0 text-[#18332E]"
        >
          <svg width={d.size} height={d.size * 1.45} viewBox="0 0 36 52" fill="none">
            <path
              d="M18 3C10 15 4 24 4 32C4 40 10.2 46 18 46C25.8 46 32 40 32 32C32 24 26 15 18 3Z"
              fill="#EFE7DB"
              fillOpacity="0.75"
              stroke="#18332E"
              strokeWidth="1.4"
            />
            {/* Rayos superiores del ojo */}
            <path d="M18 17V13M12 19L10 15.5M24 19L26 15.5" stroke="#C06C47" strokeWidth="1.3" strokeLinecap="round" />
            {/* Párpados */}
            <path
              d="M8 30C12 24.5 24 24.5 28 30C24 35.5 12 35.5 8 30Z"
              fill="#F7F2EA"
              stroke="#18332E"
              strokeWidth="1.4"
            />
            <circle cx="18" cy="30" r="4.2" fill="#18332E" />
            <circle cx="18" cy="30" r="1.8" fill="#C06C47" />
            <circle cx="19.2" cy="28.8" r="0.9" fill="#F7F2EA" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function LotusDivider() {
  const words = ["RESPIRA", "PRESENCIA", "CORONADO", "PRANAYAMA", "EQUILIBRIO", "PACÍFICO"];

  return (
    <section className="relative py-24 md:py-32 px-4 overflow-hidden bg-[#F7F2EA] border-y border-[#18332E]/15 select-none">
      {/* Lluvia densa de ojos místicos */}
      <MysticEyeRain />

      {/* Tipografía editorial monumental de fondo estilo Yogamaya NYC */}
      <div className="relative z-0 max-w-7xl mx-auto flex flex-col items-center justify-center leading-[0.86] text-center pointer-events-none">
        <div className="font-serif text-[13vw] md:text-[8.5rem] tracking-tight text-[#18332E]/90 uppercase">
          RESPIRA · CALMA
        </div>
        <div className="font-serif italic text-[13vw] md:text-[8.5rem] tracking-tight text-[#18332E]/85 uppercase">
          PLAYA CORONADO
        </div>
        <div className="font-serif text-[13vw] md:text-[8.5rem] tracking-tight text-[#18332E]/90 uppercase">
          CUERPO · MENTE
        </div>
      </div>

      {/* Composición central superpuesta: Ondas hipnóticas + Mano orgánica y Loto de 9 pétalos */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
        <div className="relative w-[360px] h-[360px] md:w-[460px] md:h-[460px] flex items-center justify-center">
          {/* 6 ondas concéntricas con contraste nítido */}
          {[1, 2, 3, 4, 5, 6].map((ring) => (
            <motion.div
              key={ring}
              animate={{
                scale: [1, 1.045, 1],
                opacity: [0.32, 0.62, 0.32],
              }}
              transition={{
                duration: 4.5 + ring * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: ring * 0.25,
              }}
              style={{
                width: `${ring * 74}px`,
                height: `${ring * 74}px`,
              }}
              className="absolute rounded-full border-[1.3px] border-[#18332E]/45"
            />
          ))}

          {/* Ilustración estilo grabado artesanal 3D: Mano orgánica sosteniendo Loto */}
          <motion.svg
            width="340"
            height="340"
            viewBox="0 0 320 320"
            fill="none"
            xmlns="http://w3.org"
            animate={{ y: [-6, 6, -6], rotate: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-20 drop-shadow-[0_22px_32px_rgba(24,51,46,0.28)]"
          >
            <defs>
              <linearGradient id="petalMain" x1="160" y1="30" x2="160" y2="175" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F4D5BD" />
                <stop offset="48%" stopColor="#C87551" />
                <stop offset="100%" stopColor="#6D3520" />
              </linearGradient>
              <linearGradient id="petalSide" x1="160" y1="55" x2="160" y2="175" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EFE7DB" />
                <stop offset="60%" stopColor="#D4A387" />
                <stop offset="100%" stopColor="#8B4B32" />
              </linearGradient>
              <linearGradient id="skinOrganic" x1="120" y1="150" x2="210" y2="295" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F9F2E8" />
                <stop offset="55%" stopColor="#E3D2BC" />
                <stop offset="100%" stopColor="#B0987C" />
              </linearGradient>
            </defs>

            {/* Aura solar sutil detrás del loto */}
            <circle cx="160" cy="115" r="76" fill="#F7F2EA" fillOpacity="0.82" stroke="#C06C47" strokeWidth="1.2" strokeDasharray="4 4" />

            {/* Pétalos inferiores abiertos */}
            <path d="M160 166C106 168 68 148 56 122C88 124 128 140 160 166Z" fill="url(#petalSide)" stroke="#18332E" strokeWidth="1.8" />
            <path d="M160 166C214 168 252 148 264 122C232 124 192 140 160 166Z" fill="url(#petalSide)" stroke="#18332E" strokeWidth="1.8" />

            {/* Pétalos medios amplios */}
            <path d="M160 166C114 152 86 116 88 78C116 94 142 126 160 166Z" fill="url(#petalSide)" stroke="#18332E" strokeWidth="1.8" />
            <path d="M160 166C206 152 234 116 232 78C204 94 178 126 160 166Z" fill="url(#petalSide)" stroke="#18332E" strokeWidth="1.8" />

            {/* Pétalos internos envolventes */}
            <path d="M160 168C130 144 116 104 126 60C144 82 154 122 160 168Z" fill="url(#petalMain)" stroke="#18332E" strokeWidth="1.8" />
            <path d="M160 168C190 144 204 104 194 60C176 82 166 122 160 168Z" fill="url(#petalMain)" stroke="#18332E" strokeWidth="1.8" />

            {/* Pétalo central coronado */}
            <path d="M160 34C140 72 140 124 160 170C180 124 180 72 160 34Z" fill="url(#petalMain)" stroke="#18332E" strokeWidth="2" />
            <path d="M160 50V158" stroke="#F7F2EA" strokeOpacity="0.7" strokeWidth="1.3" strokeDasharray="2 3" />

            {/* Base de loto y tallo curvo orgánico */}
            <path d="M144 168C152 175 168 175 176 168" stroke="#18332E" strokeWidth="2" strokeLinecap="round" />
            <path d="M160 172C160 186 156 198 152 212" stroke="#18332E" strokeWidth="2.8" strokeLinecap="round" />

            {/* Mano mística orgánica inclinada (estilo Yogamaya NYC) */}
            <g transform="rotate(-8 155 245)">
              {/* Muñeca y brazalete grabado */}
              <path
                d="M128 258L124 304C138 310 166 310 180 304L176 258"
                fill="url(#skinOrganic)"
                stroke="#18332E"
                strokeWidth="1.8"
              />
              <path d="M126 278C142 283 162 283 178 278" stroke="#C06C47" strokeWidth="2.2" />
              <path d="M125 284C142 289 162 289 179 284" stroke="#18332E" strokeWidth="1.4" />

              {/* Palma y pulgar abierto elegante */}
              <path
                d="M128 260C114 246 102 232 98 220C95 212 103 207 110 214L126 230V196C126 188 136 188 137 196V224L142 184C143 176 153 176 153 185L151 222L160 188C162 180 171 182 170 190L164 226L175 202C178 195 186 198 184 206L176 260Z"
                fill="url(#skinOrganic)"
                stroke="#18332E"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Ojo protector en el centro de la palma (Hamsa / Yogamaya) */}
              <path d="M138 244C145 237 159 237 166 244C159 251 145 251 138 244Z" fill="#F7F2EA" stroke="#18332E" strokeWidth="1.4" />
              <circle cx="152" cy="244" r="3.5" fill="#C06C47" />
              <circle cx="152" cy="244" r="1.4" fill="#18332E" />
            </g>
          </motion.svg>
        </div>
      </div>
    </section>
  );
}

export function SacredMandalaBg() {
  return null;
}

export function WelcomeRetreatCard({ lang }: { lang: "es" | "en" }) {
  return null;
}
