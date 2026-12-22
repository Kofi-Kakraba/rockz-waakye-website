"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { useStore } from "@/components/providers/store-provider"

const FULL_MS = 2400
const QUICK_MS = 700

export function LogoIntro() {
  const { settings } = useStore()
  const [done, setDone] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const animations = ref.current?.getAnimations({ subtree: true }) ?? []
    if (animations.length > 0 && animations.every((a) => a.playState === "finished")) {
      setDone(true)
      return
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timer = window.setTimeout(() => setDone(true), (reduce ? QUICK_MS : FULL_MS) + 300)
    return () => window.clearTimeout(timer)
  }, [])

  if (done) return null

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-logo-intro=""
      onAnimationEnd={() => setDone(true)}
      className="fixed inset-0 z-[90] grid place-items-center overflow-hidden bg-bone motion-safe:animate-intro-veil motion-reduce:animate-intro-quick"
    >
      {settings.logoUrl ? (
        <span className="relative h-[clamp(11rem,44vh,24rem)] w-[min(88vw,26rem)] motion-safe:animate-intro-logo">
          <Image
            src={settings.logoUrl}
            alt=""
            fill
            preload
            sizes="(min-width: 768px) 26rem, 88vw"
            unoptimized
            className="object-contain"
          />
        </span>
      ) : (
        <span className="px-6 text-center font-display text-[clamp(2.5rem,8vw,4.5rem)] leading-none font-[460] tracking-[-0.02em] italic motion-safe:animate-intro-logo">
          {settings.name}
        </span>
      )}
    </div>
  )
}
