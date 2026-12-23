import type { CSSProperties } from "react"
import type { Settings } from "./types"

/**
 * One file per restaurant. `restaurant.config.ts` holds the values that change
 * from site to site; everything else (layout, ordering, dashboard) is shared.
 * `npm run new-restaurant` writes this file for a new restaurant.
 */

export const FONT_PAIRS = ["editorial", "classic", "modern"] as const
export type FontPair = (typeof FONT_PAIRS)[number]

export type StoryPhoto = {
  src: string
  alt: string
}

export type StoryStat = {
  value: string
  label: string
}

export type Branch = {
  name: string
  /** Street address shown on the card. */
  address: string
  /** Optional landmark line, e.g. "opposite Afrikiko". */
  landmark?: string
  /** Free text hours for this branch, e.g. "Mon-Thu 7:00-22:00". */
  hours: string
  /** Every number is rendered as its own click-to-call link. */
  phones: string[]
  mapUrl?: string
  plusCode?: string
}

export type OrderLinks = {
  /** WhatsApp number; digits are extracted, so "+233 50 050 0501" is fine. */
  whatsapp?: string
  /** Delivery app storefronts. */
  boltFood?: string
  glovo?: string
}

export type RestaurantConfig = {
  /** Folder and repository name, e.g. "harbour-kitchen". */
  slug: string
  /** Everything shown on the storefront and edited later in the dashboard. */
  settings: Settings
  theme: {
    /** Background of the dark sections (story, footer accents). */
    dark: string
    /** Text colour on those dark sections. */
    darkInk: string
    /** Optional second accent for tags, badges and inline highlights. */
    leaf?: string
  }
  fonts: FontPair
  images: {
    /** Link preview image for social media and messaging apps. */
    og?: { url: string; width: number; height: number }
    /** Story section photos: the first is large, the second is the inset. */
    story: StoryPhoto[]
  }
  /** Three short facts under the story text. Leave empty to hide the row. */
  storyStats: StoryStat[]
  /** Extra branch listings; the storefront renders them in the Locations section. */
  branches?: Branch[]
  /** Direct ordering channels, used when online checkout is switched off. */
  orderLinks?: OrderLinks
}

const HEX = /^#[0-9a-fA-F]{6}$/

export function isHexColour(value: string): boolean {
  return HEX.test(value)
}

/** Black or white, whichever reads on top of the given background. */
export function readableOn(hex: string): string {
  const n = parseInt(hex.slice(1), 16)
  const channels = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
  return luminance > 0.4 ? "#111111" : "#FFFFFF"
}

/** CSS variables that give each restaurant its own palette. */
export function themeStyle(config: RestaurantConfig): CSSProperties {
  return {
    "--brand": config.settings.brandAccent,
    "--on-brand": readableOn(config.settings.brandAccent),
    "--moss": config.theme.dark,
    "--moss-ink": config.theme.darkInk,
    "--leaf": config.theme.leaf ?? config.theme.dark,
  } as CSSProperties
}
