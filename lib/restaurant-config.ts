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
}

const HEX = /^#[0-9a-fA-F]{6}$/

export function isHexColour(value: string): boolean {
  return HEX.test(value)
}

/** CSS variables that give each restaurant its own palette. */
export function themeStyle(config: RestaurantConfig): CSSProperties {
  return {
    "--brand": config.settings.brandAccent,
    "--moss": config.theme.dark,
    "--moss-ink": config.theme.darkInk,
  } as CSSProperties
}
