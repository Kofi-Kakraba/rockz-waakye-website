"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"

type WordmarkSettings = { name: string; logoUrl?: string | null }

/**
 * The restaurant's logo, or its name in the display face when no logo is set.
 * Shared by the website and the dashboard so both show the same mark.
 */
export function Wordmark({
  settings,
  className,
  compact = false,
}: {
  settings: WordmarkSettings
  className?: string
  compact?: boolean
}) {
  if (settings.logoUrl) {
    return (
      <span className={cn("relative block", compact ? "h-10 w-16" : "h-20 w-20 md:h-28 md:w-36", className)}>
        <Image
          src={settings.logoUrl}
          alt={settings.name}
          fill
          sizes={compact ? "64px" : "(min-width: 768px) 144px, 80px"}
          unoptimized={settings.logoUrl.startsWith("data:")}
          className="object-contain object-left"
        />
      </span>
    )
  }
  return (
    <span
      className={cn(
        "font-display leading-none font-[460] tracking-[-0.02em] italic",
        "whitespace-nowrap",
        compact ? "text-2xl" : "text-[1.6rem] sm:text-3xl md:text-4xl",
        className,
      )}
    >
      {settings.name}
    </span>
  )
}
