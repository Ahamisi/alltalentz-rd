import { Geist, Geist_Mono, Instrument_Serif, Poppins, Montserrat } from "next/font/google";

// 2026 redesign type stack (Figma: All Talentz 2026 · Typography).
// Exposed as CSS variables so they only apply where the redesign opts in.
export const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

export const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

// Display serif used for the second line of section headings.
export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
  variable: "--font-instrument-serif",
});

// Header nav links use Poppins in the design.
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-poppins",
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-montserrat",
});

export const fontVariables = [
  geist.variable,
  geistMono.variable,
  instrumentSerif.variable,
  poppins.variable,
  montserrat.variable,
].join(" ");
