import {
  Reem_Kufi,
  Playfair_Display,
  IBM_Plex_Sans_Arabic,
  Michroma,
  Cinzel,
} from "next/font/google";

export const reemKufi = Reem_Kufi({
  variable: "--font-heading-ar",
  subsets: ["arabic"],
  weight: "variable",
  display: "swap",
});

export const playfair = Playfair_Display({
  variable: "--font-heading-en",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: [],
});

export const michroma = Michroma({
  variable: "--font-wordmark",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
});

export const cinzel = Cinzel({
  variable: "--font-luxe",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

export const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-body",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const FONT_VARIABLES = [
  reemKufi.variable,
  playfair.variable,
  plexArabic.variable,
  michroma.variable,
  cinzel.variable,
].join(" ");
