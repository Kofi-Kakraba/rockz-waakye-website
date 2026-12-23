"use client"

import { ArrowUpRight, BadgeCheck, MapPin, Wallet } from "lucide-react"
import { useStore } from "@/components/providers/store-provider"
import { formatPrice } from "@/lib/money"

/** In-house prices against what the delivery apps charge for the same plate. */
const COMPARISON = [
  { dish: "Standard Waakye Package", ours: 9000, apps: 14000 },
  { dish: "The Werks Waakye Package", ours: 10000, apps: 15500 },
  { dish: "Abrokyire Travel Pack", ours: 12000, apps: 19700 },
]

export function OrderDirect() {
  const { settings } = useStore()
  const fmt = (cents: number) => formatPrice(cents, settings.currency, settings.locale)

  return (
    <section id="direct" className="bg-paper">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <p className="eyebrow text-ink-soft">Order direct</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,6vw,4.25rem)] leading-[0.98] tracking-[-0.02em]">
              No app. No commission. The whole plate stays ours.
            </h2>
            <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-ink-soft">
              This is our own site. An order placed here comes straight to the kitchen, at the price on the board, with
              nothing skimmed off on the way. Where apps list our waakye, their cut is added on top of it — and that
              extra money never reaches us.
            </p>

            <ul className="mt-9 grid gap-5">
              <li className="flex gap-4">
                <Wallet className="mt-0.5 size-5 shrink-0 text-moss" />
                <div>
                  <p className="font-medium">The whole price, every time</p>
                  <p className="mt-0.5 text-[0.9375rem] text-ink-soft">
                    A percent of every app order goes to the app. Here it does not.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-moss" />
                <div>
                  <p className="font-medium">Our platform, our rules</p>
                  <p className="mt-0.5 text-[0.9375rem] text-ink-soft">
                    The menu, the prices and the hours are ours to change the moment they change.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-moss" />
                <div>
                  <p className="font-medium">Straight to the kitchen</p>
                  <p className="mt-0.5 text-[0.9375rem] text-ink-soft">
                    Your order lands with the people cooking it, not with a middleman.
                  </p>
                </div>
              </li>
            </ul>

            <a
              href="#menu"
              className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-action px-6 text-[0.9375rem] font-medium text-on-action transition hover:bg-action/85"
            >
              Start an order
              <ArrowUpRight className="size-4" />
            </a>
          </div>

          <div className="self-start rounded-3xl bg-bone p-7 ring-1 ring-ink/5 md:p-9">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
              <h3 className="eyebrow text-ink-soft">Same plate, two prices</h3>
              <p className="text-xs text-ink-soft">Per package</p>
            </div>
            <table className="mt-2 w-full text-left">
              <thead>
                <tr className="text-xs tracking-wide text-ink-soft uppercase">
                  <th scope="col" className="py-3 font-medium">
                    Plate
                  </th>
                  <th scope="col" className="py-3 text-right font-medium">
                    Here
                  </th>
                  <th scope="col" className="py-3 text-right font-medium">
                    Apps
                  </th>
                  <th scope="col" className="py-3 text-right font-medium">
                    Saved
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.dish} className="border-t border-line">
                    <th scope="row" className="py-4 pr-3 text-[0.9375rem] font-medium">
                      {row.dish}
                    </th>
                    <td className="tabular py-4 text-right text-[0.9375rem] font-semibold">{fmt(row.ours)}</td>
                    <td className="tabular py-4 text-right text-[0.9375rem] text-ink-soft line-through">
                      {fmt(row.apps)}
                    </td>
                    <td className="tabular py-4 text-right text-[0.9375rem] font-semibold text-moss">
                      {fmt(row.apps - row.ours)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-5 border-t border-line pt-5 text-xs leading-relaxed text-ink-soft">
              App prices are what the delivery apps list for the same packages; the difference is their markup.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
