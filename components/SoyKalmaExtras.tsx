"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, ShieldCheck } from "lucide-react";

const FAQS = {
  es: [
    { q: "¿Necesito experiencia previa o flexibilidad para empezar?", a: "No. Todas las sesiones se adaptan a tu movilidad real, ya sea que busques aliviar rigidez, recuperarte de correr o dar tus primeros pasos en yoga." },
    { q: "¿Dónde exactamente en Coronado se realizan las prácticas?", a: "Nos reunimos frente al mar en el área de Playa Coronado (punto exacto enviado al confirmar por WhatsApp), y también ofrecemos sesiones privadas a domicilio en residencias o PHs de la zona." },
    { q: "¿Qué pasa si llueve o prefiero una clase privada?", a: "Contamos con opciones bajo techo frente a la brisa marina y horarios flexibles 1:1 para adaptarnos a tu agenda o clima." },
    { q: "¿Puedo tomar sesiones sueltas si estoy de visita el fin de semana?", a: "Sí, manejamos tanto sesiones individuales para visitantes de fin de semana como planes regulares para residentes." },
  ],
  en: [
    { q: "Do I need prior experience or flexibility to join?", a: "Not at all. Every session is tailored to your body, whether you are recovering from running, relieving tension, or starting from scratch." },
    { q: "Where exactly in Coronado do sessions take place?", a: "We gather oceanfront in the Playa Coronado area (exact pin shared upon WhatsApp confirmation), and we also offer private sessions at your residence or condo." },
    { q: "What if it rains or I prefer a private 1-on-1 session?", a: "We have covered ocean-breeze options and flexible 1-on-1 scheduling tailored to your routine." },
    { q: "Can I book single drop-in sessions for a weekend visit?", a: "Yes, we offer both single drop-in sessions for weekend visitors and ongoing packages for local residents." },
  ],
};

export function MetricsStrip({ lang }: { lang: "es" | "en" }) {
  const items = lang === "es"
    ? [
        { k: "6:30 AM", v: "Prácticas matutinas frente al Pacífico" },
        { k: "100%", v: "Adaptado a todos los niveles y edades" },
        { k: "1:1 & Grupos", v: "Playa Coronado y alrededores, Panamá" },
      ]
    : [
        { k: "6:30 AM", v: "Morning practices facing the Pacific" },
        { k: "100%", v: "Adapted to all levels and ages" },
        { k: "1:1 & Groups", v: "Playa Coronado & surroundings, Panama" },
      ];

  return (
    <section className="border-y border-[#18332E]/10 bg-[#EFE7DB]/80 py-10 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-center md:text-left">
        {items.map((it, idx) => (
          <motion.div
            key={it.k}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="flex flex-col md:flex-row items-center gap-4"
          >
            <span className="font-serif italic text-3xl md:text-4xl text-[#C06C47] font-medium">{it.k}</span>
            <span className="text-xs uppercase tracking-widest text-[#18332E]/80 font-semibold max-w-[200px]">{it.v}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function FaqSection({ lang }: { lang: "es" | "en" }) {
  const [open, setOpen] = useState<number | null>(0);
  const list = FAQS[lang];

  return (
    <section className="py-24 px-6 bg-[#EFE7DB]/60 border-t border-[#18332E]/10">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <p className="text-xs font-bold tracking-[0.28em] text-[#C06C47] uppercase">
            {lang === "es" ? "ANTES DE ESCRIBIRNOS" : "BEFORE YOU REACH OUT"}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl">
            {lang === "es" ? "Preguntas frecuentes" : "Frequently asked questions"}
          </h2>
        </div>

        <div className="space-y-3">
          {list.map((item, i) => (
            <div key={item.q} className="rounded-2xl bg-[#F7F2EA] border border-[#18332E]/10 overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif text-xl font-medium"
              >
                <span>{item.q}</span>
                {open === i ? <Minus className="w-4 h-4 text-[#C06C47] shrink-0" /> : <Plus className="w-4 h-4 text-[#C06C47] shrink-0" />}
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6 text-sm text-[#18332E]/80 leading-relaxed"
                  >
                    {item.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-[#18332E]/65 pt-2">
          <ShieldCheck className="w-4 h-4 text-[#C06C47]" />
          <span>
            {lang === "es"
              ? "Privacidad protegida conforme a la Ley 81 de 2019 de Panamá · Sin cookies de rastreo."
              : "Privacy protected under Panama Law 81 of 2019 · Zero tracking cookies."}
          </span>
        </div>
      </div>
    </section>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp SoyKalma"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#18332E] text-[#F7F2EA] flex items-center justify-center shadow-2xl border border-[#C06C47]/50 hover:bg-[#C06C47] hover:scale-105 transition"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}

