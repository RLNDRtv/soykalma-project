"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, MapPin, Clock, ArrowUpRight, CheckCircle2, Compass, HeartHandshake, Wind } from "lucide-react";
import { SacredMandala } from "@/components/SacredMandala";
import { BreathPreloader, FilmGrain } from "@/components/LuxuryEffects";
import { PranayamaPlayer } from "@/components/PranayamaPlayer";
import { COPY } from "@/components/copy"; import { LotusDivider, SacredMandalaBg, WelcomeRetreatCard } from "@/components/YogamayaArt"; import { MetricsStrip, FaqSection, FloatingWhatsApp } from "@/components/SoyKalmaExtras";

export default function Home() {
  const [lang, setLang] = useState<"es" | "en">("es");
  const t = COPY[lang];
  const [selectedStyle, setSelectedStyle] = useState(0);
  const [selectedFormat, setSelectedFormat] = useState(0);
  const [selectedDay, setSelectedDay] = useState(0);

  const handleWhatsAppBooking = () => {
    const styleName = t.modalities[selectedStyle].name;
    const formatName = t.formats[selectedFormat];
    const dayName = t.days[selectedDay];
    const msg = lang === "es"
      ? `Hola Edimar, me gustaría reservar una sesión en SoyKalma Project (Coronado):%0A• Práctica: ${styleName}%0A• Modalidad: ${formatName}%0A• Cuándo: ${dayName}`
      : `Hi Edimar, I would like to book a SoyKalma Project session in Coronado:%0A• Practice: ${styleName}%0A• Format: ${formatName}%0A• Timeframe: ${dayName}`;
    window.open(`https://wa.me/50762765391?text=${msg}`, "_blank");
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#F7F2EA] text-[#18332E]">
      
      <FilmGrain />

      <div className="bg-[#18332E] text-[#F7F2EA] text-[11px] tracking-[0.26em] py-2.5 overflow-hidden">
        <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, ease: "linear", duration: 30 }} className="whitespace-nowrap flex w-max">
          <span>{t.ticker}</span><span>{t.ticker}</span>
        </motion.div>
      </div>

      <header className="sticky top-0 z-40 bg-[#F7F2EA]/90 backdrop-blur-md border-b border-[#18332E]/10">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <img src="/images/logo.png" alt="SoyKalma Project" className="h-14 w-auto object-contain" />
          </a>
          <nav className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.22em] font-semibold text-[#18332E]/80">
            <a href="#practica" className="hover:text-[#C06C47] transition">{t.nav[0]}</a>
            <a href="#modalidades" className="hover:text-[#C06C47] transition">{t.nav[1]}</a>
            <a href="#edimar" className="hover:text-[#C06C47] transition">{t.nav[2]}</a>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setLang(lang === "es" ? "en" : "es")} className="px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider border border-[#18332E]/25 hover:border-[#C06C47] transition">
              {lang === "es" ? "EN" : "ES"}
            </button>
            <a href="#reservar" className="px-6 py-3 rounded-full bg-[#18332E] text-[#F7F2EA] text-xs font-bold tracking-wider uppercase hover:bg-[#C06C47] transition">
              {t.nav[3]}
            </a>
          </div>
        </div>
      </header>

      <section className="relative pt-14 pb-28 px-6 overflow-hidden">
        <SacredMandala className="w-[640px] h-[640px] text-[#C06C47]/15 absolute -top-20 -left-32" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="lg:col-span-7 space-y-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.28em] text-[#C06C47] uppercase">
              <Sparkles className="w-3.5 h-3.5" /> {t.badge}
            </span>
            <h1 className="font-serif text-6xl sm:text-7xl xl:text-[5.5rem] leading-[0.96] font-normal tracking-tight">
              {t.h1a} <span className="italic text-[#C06C47] block mt-2">{t.h1b}</span>
            </h1>
            <p className="text-base md:text-lg text-[#18332E]/80 max-w-xl leading-relaxed">{t.lead}</p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#reservar" className="px-8 py-4 rounded-full bg-[#18332E] text-[#F7F2EA] text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 hover:bg-[#C06C47] transition shadow-lg">
                {t.ctaPrimary} <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href="#practica" className="px-8 py-4 rounded-full border border-[#18332E]/25 text-xs font-bold uppercase tracking-widest hover:border-[#C06C47] transition">
                {t.ctaSecondary}
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="lg:col-span-5 relative">
            <div className="relative rounded-t-full rounded-b-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-[#EAE0D2]">
              <video src="/images/hero-loop.mp4" poster="/images/yoga-mar-1.jpg" autoPlay loop muted playsInline className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      <SacredMandalaBg /> <MetricsStrip lang={lang} /> <LotusDivider /> <PranayamaPlayer lang={lang} />
      <section id="practica" className="py-24 px-6 bg-[#EFE7DB] border-y border-[#18332E]/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold tracking-[0.28em] text-[#C06C47] uppercase mb-3">{t.practiceEyebrow}</p>
          <h2 className="font-serif text-4xl md:text-6xl mb-16">{t.practiceTitle}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {t.pillars.map((item) => (
              <div key={item.num} className="p-9 rounded-3xl bg-[#F7F2EA] border border-[#18332E]/10 space-y-4 hover:-translate-y-1 hover:border-[#C06C47] transition">
                <span className="font-serif italic text-4xl text-[#C06C47]">{item.num}</span>
                <h3 className="font-serif text-2xl font-medium">{item.title}</h3>
                <p className="text-sm text-[#18332E]/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="modalidades" className="py-28 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid md:grid-cols-2 gap-10 items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.28em] text-[#C06C47] uppercase mb-3">{t.modalitiesEyebrow}</p>
              <h2 className="font-serif text-4xl md:text-6xl">{t.modalitiesTitle}</h2>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <img src="/images/yoga-mar-2.jpg" alt="Estiramiento" className="rounded-2xl h-36 w-full object-cover shadow-md" />
              <img src="/images/yoga-mar-3.jpg" alt="Respiracion" className="rounded-2xl h-36 w-full object-cover shadow-md" />
              <img src="/images/yoga-mar-4.jpg" alt="Postura" className="rounded-2xl h-36 w-full object-cover shadow-md" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.modalities.map((mod, idx) => (
              <div key={mod.name} onClick={() => setSelectedStyle(idx)} className={`cursor-pointer p-8 rounded-3xl border transition flex flex-col justify-between ${selectedStyle === idx ? "bg-[#18332E] text-[#F7F2EA] border-[#18332E] shadow-xl" : "bg-white/75 border-[#18332E]/10 hover:border-[#C06C47]"}`}>
                <div className="space-y-3">
                  <span className="text-[11px] font-bold tracking-[0.22em] text-[#C06C47] uppercase">{mod.tag}</span>
                  <h3 className="font-serif text-2xl">{mod.name}</h3>
                  <p className={`text-sm leading-relaxed ${selectedStyle === idx ? "text-[#F7F2EA]/85" : "text-[#18332E]/75"}`}>{mod.detail}</p>
                </div>
                <div className="pt-6 flex items-center gap-2 text-xs font-bold text-[#C06C47]">
                  <Compass className="w-4 h-4" />
                  <span>{lang === "es" ? "Seleccionar" : "Select"}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reservar" className="py-28 px-6 bg-[#18332E] text-[#F7F2EA] relative overflow-hidden">
        <SacredMandala className="w-[540px] h-[540px] text-[#C06C47]/15 absolute -bottom-32 -left-24" />
        <div className="max-w-4xl mx-auto relative z-10 space-y-10">
          <div className="text-center space-y-3">
            <p className="text-xs font-bold tracking-[0.28em] text-[#E09F7D] uppercase">{t.bookingEyebrow}</p>
            <h2 className="font-serif text-4xl md:text-6xl">{t.bookingTitle}</h2>
            <p className="text-sm text-[#F7F2EA]/80 max-w-lg mx-auto">{t.bookingSub}</p>
          </div>
          <div className="p-8 md:p-12 rounded-3xl bg-[#F7F2EA] text-[#18332E] space-y-8 shadow-2xl">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider mb-3 text-[#C06C47]">{t.styleLabel}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {t.modalities.map((m, i) => (
                  <button key={m.name} type="button" onClick={() => setSelectedStyle(i)} className={`p-4 rounded-2xl text-left text-sm font-medium border flex items-center justify-between transition ${selectedStyle === i ? "border-[#18332E] bg-[#18332E] text-white" : "border-[#18332E]/15 hover:border-[#C06C47]"}`}>
                    <span>{m.name}</span>
                    {selectedStyle === i && <CheckCircle2 className="w-4 h-4 text-[#E09F7D]" />}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-3 text-[#C06C47]">{t.formatLabel}</p>
                <div className="space-y-2">
                  {t.formats.map((f, i) => (
                    <button key={f} type="button" onClick={() => setSelectedFormat(i)} className={`w-full p-3.5 rounded-xl text-left text-sm border transition ${selectedFormat === i ? "border-[#C06C47] bg-[#C06C47]/15 font-semibold" : "border-[#18332E]/15"}`}>{f}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-3 text-[#C06C47]">{t.dayLabel}</p>
                <div className="space-y-2">
                  {t.days.map((d, i) => (
                    <button key={d} type="button" onClick={() => setSelectedDay(i)} className={`w-full p-3.5 rounded-xl text-left text-sm border transition ${selectedDay === i ? "border-[#C06C47] bg-[#C06C47]/15 font-semibold" : "border-[#18332E]/15"}`}>{d}</button>
                  ))}
                </div>
              </div>
            </div>
            <button type="button" onClick={handleWhatsAppBooking} className="w-full py-4 rounded-full bg-[#18332E] text-[#F7F2EA] font-bold text-xs tracking-widest uppercase hover:bg-[#C06C47] transition flex items-center justify-center gap-2 shadow-lg">
              <Wind className="w-4 h-4" /> {t.sendBtn}
            </button>
          </div>
        </div>
      </section>

      <section id="edimar" className="py-28 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <img src="/images/cuencos-edimar.jpg" alt="Edimar SoyKalma Project" className="rounded-t-full rounded-b-3xl shadow-2xl border-4 border-white aspect-[4/5] object-cover w-full" />
          </div>
          <div className="md:col-span-7 space-y-6">
            <p className="text-xs font-bold tracking-[0.28em] text-[#C06C47] uppercase">{t.guideEyebrow}</p>
            <h2 className="font-serif text-4xl md:text-6xl">{t.guideTitle}</h2>
            <p className="text-base md:text-lg text-[#18332E]/80 leading-relaxed">{t.guideBio}</p>
            <div className="p-6 rounded-2xl bg-[#EFE7DB] space-y-3 text-sm border border-[#18332E]/10">
              <div className="flex items-center gap-3"><Clock className="w-4 h-4 text-[#C06C47]" /><span>{t.location}</span></div>
              <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-[#C06C47]" /><span>{t.bring}</span></div>
            </div>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[#C06C47] hover:underline">
              <HeartHandshake className="w-4 h-4" /> {t.instaLabel}
            </a>
          </div>
        </div>
      </section>

      <FaqSection lang={lang} /> <WelcomeRetreatCard lang={lang} /> <FloatingWhatsApp /> <footer className="py-10 px-6 border-t border-[#18332E]/10 text-center text-xs text-[#18332E]/65">
        <p>© 2026 SoyKalma Project · Coronado, Panamá · WhatsApp +507 6276-5391</p>
      </footer>
    </main>
  );
}





