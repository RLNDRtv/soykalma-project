import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { LocalBusinessSchema } from "@/components/LocalBusinessSchema";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
});

const sanskrit = Tiro_Devanagari_Sanskrit({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-sanskrit",
});

export const metadata: Metadata = {
  title: "SoyKalma Project · Yoga y Respiración en Coronado, Panamá",
  description:
    "Sesiones presenciales frente al mar en Coronado, Panamá. Respiración consciente, yoga terapéutico, restaurativo, Vinyasa y Hatha guiados por Edimar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable} ${sanskrit.variable}`}>
      <body className="bg-paper text-ink font-sans antialiased">
        <LocalBusinessSchema />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
