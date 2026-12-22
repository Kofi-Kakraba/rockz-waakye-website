import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { restaurant } from "@/restaurant.config"
import { FONT_PAIRS, isHexColour, themeStyle } from "@/lib/restaurant-config"
import { settingsSchema } from "@/lib/admin-schemas"
import { seedSettings } from "@/lib/seed"

const publicFile = (url: string) => path.join(process.cwd(), "public", url)

describe("restaurant config", () => {
  it("has settings the dashboard would also accept", () => {
    expect(() => settingsSchema.parse(restaurant.settings)).not.toThrow()
  })

  it("is the source of the demo storefront settings", () => {
    expect(seedSettings).toBe(restaurant.settings)
  })

  it("uses a valid slug, font pair and hex colours", () => {
    expect(restaurant.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    expect(FONT_PAIRS).toContain(restaurant.fonts)
    expect(isHexColour(restaurant.settings.brandAccent)).toBe(true)
    expect(isHexColour(restaurant.theme.dark)).toBe(true)
    expect(isHexColour(restaurant.theme.darkInk)).toBe(true)
  })

  it("points at photos that exist in public/", () => {
    const photos = [...restaurant.images.story.map((photo) => photo.src)]
    if (restaurant.images.og) photos.push(restaurant.images.og.url)

    for (const url of photos) {
      expect(url.startsWith("/"), `${url} should be a site-relative path`).toBe(true)
      expect(fs.existsSync(publicFile(url)), `missing file: public${url}`).toBe(true)
    }
  })

  it("keeps story stats to the three columns the layout provides", () => {
    expect(restaurant.storyStats.length).toBeLessThanOrEqual(3)
  })

  it("turns the theme into CSS variables", () => {
    expect(themeStyle(restaurant)).toMatchObject({
      "--brand": restaurant.settings.brandAccent,
      "--moss": restaurant.theme.dark,
      "--moss-ink": restaurant.theme.darkInk,
    })
  })
})
