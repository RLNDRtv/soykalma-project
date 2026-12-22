"use client";
import { motion } from "framer-motion";

export function MysticEyeRain() {
  const drops = [
    { left: "6%", delay: 0, dur: 8.5, size: 30 },
    { left: "18%", delay: 2.5, dur: 10.2, size: 24 },
    { left: "32%", delay: 1.2, dur: 9.2, size: 34 },
    { left: "68%", delay: 2.6, dur: 9.5, size: 32 },
    { left: "82%", delay: 1.1, dur: 10.2, size: 26 },
    { left: "92%", delay: 3.5, dur: 8.8, size: 34 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden="true">
      {drops.map((d, i) => (
        <motion.div
          key={i}
          style={{ left: d.left }}
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 720, opacity: [0, 0.55, 0.55, 0] }}
          transition={{ duration: d.dur, repeat: Infinity, delay: d.delay, ease: "linear" }}
          className="absolute top-0 text-[#18332E]"
        >
          <svg width={d.size} height={d.size * 1.45} viewBox="0 0 36 52" fill="none">
            <path d="M18 3C10 15 4 24 4 32C4 40 10.2 46 18 46C25.8 46 32 40 32 32C32 24 26 15 18 3Z" fill="#EFE7DB" fillOpacity="0.8" stroke="#18332E" strokeWidth="1.4" />
            <path d="M8 30C12 24.5 24 24.5 28 30C24 35.5 12 35.5 8 30Z" fill="#F7F2EA" stroke="#18332E" strokeWidth="1.4" />
            <circle cx="18" cy="30" r="4.2" fill="#18332E" />
            <circle cx="18" cy="30" r="1.9" fill="#C06C47" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function LotusDivider() {
  return (
    <section className="relative py-28 md:py-36 px-4 overflow-hidden bg-[#F7F2EA] border-y border-[#18332E]/15 select-none">
      <MysticEyeRain />
      <div className="relative z-0 max-w-7xl mx-auto flex flex-col items-center justify-center leading-[0.86] text-center pointer-events-none">
        <div className="font-serif text-[13vw] md:text-[8.5rem] tracking-tight text-[#18332E]/85 uppercase">RESPIRA · CALMA</div>
        <div className="font-serif italic text-[13vw] md:text-[8.5rem] tracking-tight text-[#C06C47]/80 uppercase">PLAYA CORONADO</div>
        <div className="font-serif text-[13vw] md:text-[8.5rem] tracking-tight text-[#18332E]/85 uppercase">CUERPO · MENTE</div>
      </div>

      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
        <div className="relative w-[380px] h-[380px] md:w-[500px] md:h-[500px] flex items-center justify-center">
          <motion.svg animate={{ rotate: 360 }} transition={{ duration: 65, repeat: Infinity, ease: "linear" }} viewBox="0 0 400 400" className="absolute w-full h-full opacity-80">
            <circle cx="200" cy="200" r="190" fill="none" stroke="#18332E" strokeWidth="1.2" strokeDasharray="4 6" />
            <circle cx="200" cy="200" r="176" fill="none" stroke="#C06C47" strokeWidth="1.8" />
            {Array.from({ length: 24 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 15} 200 200)`}>
                <path d="M200 12C207 24 207 34 200 42C193 34 193 24 200 12Z" fill={i % 2 === 0 ? "#D4A359" : "#C06C47"} fillOpacity="0.5" stroke="#18332E" strokeWidth="0.9" />
                <circle cx="200" cy="48" r="2.2" fill="#18332E" />
              </g>
            ))}
          </motion.svg>

          <motion.svg animate={{ rotate: -360 }} transition={{ duration: 48, repeat: Infinity, ease: "linear" }} viewBox="0 0 320 320" className="absolute w-[78%] h-[78%] opacity-90">
            <circle cx="160" cy="160" r="144" fill="#EFE7DB" fillOpacity="0.78" stroke="#D4A359" strokeWidth="2.2" />
            {Array.from({ length: 16 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 22.5} 160 160)`}>
                <path d="M160 16C168 32 168 46 160 58C152 46 152 32 160 16Z" fill="#18332E" fillOpacity="0.18" stroke="#C06C47" strokeWidth="1.2" />
              </g>
            ))}
          </motion.svg>

          <motion.svg width="280" height="280" viewBox="0 0 300 300" fill="none" animate={{ y: [-5, 5, -5] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="relative z-20 drop-shadow-[0_18px_28px_rgba(24,51,46,0.3)]">
            <defs>
              <linearGradient id="eleBody" x1="80" y1="80" x2="230" y2="250" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F9F3EA" /><stop offset="55%" stopColor="#E4D3BC" /><stop offset="100%" stopColor="#B8A084" />
              </linearGradient>
              <linearGradient id="royalCloth" x1="120" y1="120" x2="225" y2="205" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D4A359" /><stop offset="55%" stopColor="#C06C47" /><stop offset="100%" stopColor="#7C3B22" />
              </linearGradient>
            </defs>
            <path d="M166 42C156 58 156 76 166 90C176 76 176 58 166 42Z" fill="#C06C47" stroke="#18332E" strokeWidth="1.5" />
            <path d="M166 90C148 82 140 66 146 52C156 60 162 74 166 90Z" fill="#D4A359" stroke="#18332E" strokeWidth="1.4" />
            <path d="M166 90C184 82 192 66 186 52C176 60 170 74 166 90Z" fill="#D4A359" stroke="#18332E" strokeWidth="1.4" />
            <path d="M114 134C128 112 162 106 196 116C224 124 240 148 238 182L236 244H212L210 198C192 204 164 204 146 198L144 244H120L118 186" fill="url(#eleBody)" stroke="#18332E" strokeWidth="2" strokeLinejoin="round" />
            <path d="M142 114C166 108 196 112 214 128L208 186C186 194 160 194 140 184L142 114Z" fill="url(#royalCloth)" stroke="#18332E" strokeWidth="1.8" />
            <circle cx="174" cy="152" r="14" fill="#F7F2EA" fillOpacity="0.2" stroke="#F7F2EA" strokeWidth="1.3" />
            <circle cx="174" cy="152" r="5" fill="#D4A359" stroke="#18332E" strokeWidth="1.2" />
            <path d="M126 122C112 142 104 168 92 192C80 216 62 232 44 226C30 222 26 204 36 192C44 182 58 184 62 194" fill="url(#eleBody)" stroke="#18332E" strokeWidth="2" strokeLinecap="round" />
            <path d="M124 126C142 124 154 142 150 166C146 186 128 194 114 184C104 176 106 146 124 126Z" fill="#EFE7DB" stroke="#18332E" strokeWidth="1.8" />
            <path d="M84 176C68 184 56 182 48 174" stroke="#F7F2EA" strokeWidth="4" strokeLinecap="round" />
            <path d="M84 176C68 184 56 182 48 174" stroke="#18332E" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="100" cy="151" r="2.4" fill="#18332E" />
            <path d="M84 134V141M81 137H87" stroke="#C06C47" strokeWidth="1.6" strokeLinecap="round" />
          </motion.svg>
        </div>
      </div>
    </section>
  );
}
export function SacredMandalaBg() { return null; }
export function WelcomeRetreatCard({ lang }: { lang: "es" | "en" }) { return null; }
