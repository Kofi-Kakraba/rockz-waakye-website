"use client"

import { ArrowUpRight, Clock, MapPin, Phone, Users } from "lucide-react"
import { restaurant } from "@/restaurant.config"
import { useStore } from "@/components/providers/store-provider"
import { whatsappHref } from "./order-actions"

export function Locations() {
  const { settings } = useStore()
  const branches = restaurant.branches ?? []
  if (!branches.length) return null
  const bulk = whatsappHref(
    restaurant.orderLinks?.whatsapp || settings.phone,
    "Hello Rockz Waakye, I would like to enquire about catering.",
  )

  return (
    <section id="locations" className="bg-moss text-moss-ink">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 md:py-28 lg:px-12">
        <p className="eyebrow text-brand">Locations & hours</p>
        <h2 className="mt-3 max-w-3xl font-display text-[clamp(2.4rem,6vw,4.25rem)] leading-[0.98] tracking-[-0.02em]">
          Two kitchens in Accra. One never closes.
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {branches.map((b) => (
            <article
              key={b.name}
              className="flex flex-col rounded-3xl bg-white/[0.04] p-7 ring-1 ring-white/10 md:p-9"
            >
              <h3 className="font-display text-2xl leading-tight md:text-3xl">{b.name}</h3>

              <div className="mt-6 space-y-4 text-[0.9375rem] text-moss-ink/80">
                <p className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>
                    {b.address}
                    {b.landmark ? (
                      <>
                        <br />
                        <span className="text-moss-ink/60">{b.landmark}</span>
                      </>
                    ) : null}
                    {b.plusCode ? (
                      <>
                        <br />
                        <span className="text-moss-ink/60">Plus Code {b.plusCode}</span>
                      </>
                    ) : null}
                  </span>
                </p>
                <p className="flex gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>{b.hours}</span>
                </p>
                <div className="flex gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span className="flex flex-wrap gap-x-4 gap-y-1">
                    {b.phones.map((p) => (
                      <a key={p} href={`tel:${p.replace(/[^\d+]/g, "")}`} className="font-medium hover:text-brand">
                        {p}
                      </a>
                    ))}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                {b.mapUrl ? (
                  <a
                    href={b.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-medium text-on-brand hover:bg-brand/85"
                  >
                    Directions
                    <ArrowUpRight className="size-4" />
                  </a>
                ) : null}
                <a
                  href={whatsappHref(b.phones[0], `Hello ${settings.name}, I would like to order from the ${b.name} branch.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium text-moss-ink ring-1 ring-white/20 hover:bg-white/5"
                >
                  WhatsApp this branch
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-5 rounded-3xl bg-brand p-7 text-on-brand md:flex-row md:items-center md:justify-between md:p-9">
          <div className="flex gap-4">
            <Users className="mt-1 size-6 shrink-0" />
            <div>
              <h3 className="font-display text-2xl leading-tight">Catering & bulk bookings</h3>
              <p className="mt-1 max-w-xl text-[0.9375rem] opacity-80">
                Corporate lunches, weddings, private parties and festival vendor bookings. Tell us the headcount and
                the date.
              </p>
            </div>
          </div>
          <a
            href={bulk}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#111111] px-6 text-[0.9375rem] font-medium text-white hover:bg-black"
          >
            Start an enquiry
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
