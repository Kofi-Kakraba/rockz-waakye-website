"use client"

import { useEffect } from "react"
import { useStore } from "@/components/providers/store-provider"
import { isHexColour, readableOn } from "@/lib/restaurant-config"
import { restaurant } from "@/restaurant.config"

/**
 * Applies the owner's brand colour (editable in the dashboard) to the whole
 * document, including portalled dialogs. The config value is already on <html>
 * so the first paint is correct; this only overrides it after hydration.
 */
export function BrandStyle() {
  const { settings } = useStore()
  const color = isHexColour(settings.brandAccent) ? settings.brandAccent : restaurant.settings.brandAccent

  useEffect(() => {
    document.documentElement.style.setProperty("--brand", color)
    document.documentElement.style.setProperty("--on-brand", readableOn(color))
  }, [color])

  return null
}
