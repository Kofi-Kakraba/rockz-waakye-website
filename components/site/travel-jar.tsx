"use client"

import Image from "next/image"
import { ArrowUpRight, Luggage } from "lucide-react"
import { restaurant } from "@/restaurant.config"
import { useStore } from "@/components/providers/store-provider"
import { whatsappHref } from "./order-actions"

export function TravelJar() {
  const { settings } = useStore()
  const order = whatsappHref(
    restaurant.orderLinks?.whatsapp || settings.phone,
    "Hello Rockz Waakye, I would like to order an Abrokyire travel pack.",
  )

  return (
    <section id="travel" className="bg-[#111111] text-moss-ink">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 py-20 sm:px-8 md:py-28 lg:grid-cols-2 lg:gap-20 lg:px-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image
            src="/images/rockz/the-werks.jpg"
            alt="Waakye packed in a banana leaf with fish, egg and avocado"
            fill
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="eyebrow text-brand">The Abrokyire pack</p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[0.98] tracking-[-0.02em]">
            Waakye that survives the flight.
          </h2>
          <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-moss-ink/75">
            The travel pack is built for the journey: waakye, meat, wele, fish, egg, spaghetti, gari, plantain and
            seasonal avocado, packed separately or sealed in glass jars so nothing leaks in a suitcase.
          </p>
          <ul className="mt-8 grid gap-3 text-[0.9375rem] text-moss-ink/75">
            <li className="flex items-center gap-3">
              <Luggage className="size-4 text-brand" />
              Sealed jars, spill-proof for checked bags
            </li>
            <li className="flex items-center gap-3">
              <Luggage className="size-4 text-brand" />
              Every component packed on its own
            </li>
            <li className="flex items-center gap-3">
              <Luggage className="size-4 text-brand" />
              Order a day ahead so it is packed cold and ready
            </li>
          </ul>
          <a
            href={order}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-[0.9375rem] font-medium text-on-brand hover:bg-brand/85"
          >
            Order a travel pack
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
