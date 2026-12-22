import { Fraunces, Instrument_Sans, Inter, Playfair_Display, Source_Sans_3, Space_Grotesk } from "next/font/google"
import type { FontPair } from "./restaurant-config"

/**
 * Font choices a restaurant can pick from in `restaurant.config.ts`.
 * next/font needs literal options at module scope, so each pair is declared
 * here and selected by name. Both faces share the same CSS variable names, so
 * the stylesheet does not need to know which pair is in use.
 */

const fraunces = Fraunces({
  variable: "--font-display-face",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
})

const instrumentSans = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
})

const playfairDisplay = Playfair_Display({
  variable: "--font-display-face",
  subsets: ["latin"],
  display: "swap",
})

const sourceSans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display-face",
  subsets: ["latin"],
  display: "swap",
})

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
})

type FontFace = { variable: string }

export const FONT_PAIRS: Record<FontPair, { display: FontFace; body: FontFace }> = {
  /** Warm serif headlines with a clean sans body. */
  editorial: { display: fraunces, body: instrumentSans },
  /** High-contrast serif headlines with a humanist sans body. */
  classic: { display: playfairDisplay, body: sourceSans },
  /** Geometric sans headlines with a neutral sans body. */
  modern: { display: spaceGrotesk, body: inter },
}
