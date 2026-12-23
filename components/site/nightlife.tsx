"use client"

import { ArrowUpRight, Disc3, Music4 } from "lucide-react"
import { restaurant } from "@/restaurant.config"
import { useStore } from "@/components/providers/store-provider"
import { whatsappHref } from "./order-actions"

export function Nightlife() {
  const { settings } = useStore()
  const book = whatsappHref(
    restaurant.orderLinks?.whatsapp || settings.phone,
    "Hello Rockz Waakye, I would like to book a table for Friday.",
  )

  return (
    <section id="nightlife" className="bg-brand text-on-brand">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow opacity-70">Friday & Saturday</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,6.5vw,4.5rem)] leading-[0.95] tracking-[-0.02em]">
              Yenko RockzWaakye. Aftawerk till late.
            </h2>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed opacity-80">
              Live DJs, hiplife sets and the bar running past midnight. Come for the waakye, stay for the music.
            </p>
          </div>
          <a
            href={book}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-[#111111] px-6 text-[0.9375rem] font-medium text-white hover:bg-black md:self-auto"
          >
            Book a table
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        <dl className="mt-14 grid gap-6 border-t border-black/15 pt-10 sm:grid-cols-3">
          <div className="flex gap-3">
            <Music4 className="mt-0.5 size-5 shrink-0" />
            <div>
              <dt className="font-display text-xl leading-tight">Live hiplife sets</dt>
              <dd className="mt-1 text-sm opacity-75">Friday nights, resident DJs</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <Disc3 className="mt-0.5 size-5 shrink-0" />
            <div>
              <dt className="font-display text-xl leading-tight">Bar till late</dt>
              <dd className="mt-1 text-sm opacity-75">Signature cocktails and bottle service</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <ArrowUpRight className="mt-0.5 size-5 shrink-0" />
            <div>
              <dt className="font-display text-xl leading-tight">Pop-ups</dt>
              <dd className="mt-1 text-sm opacity-75">Republic Bar in Osu and Accra festivals</dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  )
}
