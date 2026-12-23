"use client"

import { MessageCircle, Phone, ShoppingBag } from "lucide-react"
import { restaurant } from "@/restaurant.config"
import { useStore } from "@/components/providers/store-provider"
import { cn } from "@/lib/utils"

const DEFAULT_MESSAGE = "Hello Rockz Waakye, I would like to place an order."

export function whatsappHref(phone: string, message: string = DEFAULT_MESSAGE) {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
}

/** Call, WhatsApp and the delivery apps, for restaurants that take orders off-site. */
export function OrderActions({
  message,
  className,
  size = "lg",
}: {
  message?: string
  className?: string
  size?: "lg" | "sm"
}) {
  const { settings } = useStore()
  const links = restaurant.orderLinks
  const whatsapp = whatsappHref(links?.whatsapp || settings.phone, message)
  const tel = `tel:${settings.phone.replace(/[^\d+]/g, "")}`
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition",
    size === "lg" ? "h-12 px-6 text-[0.9375rem]" : "h-10 px-4 text-sm",
  )
  const quiet = "text-ink ring-1 ring-ink/20 hover:bg-ink/5"

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, "bg-brand text-on-brand hover:bg-brand/85")}
      >
        <MessageCircle className="size-4" />
        Order on WhatsApp
      </a>
      <a href={tel} className={cn(base, quiet)}>
        <Phone className="size-4" />
        Call {settings.phone}
      </a>
      {links?.boltFood ? (
        <a href={links.boltFood} target="_blank" rel="noopener noreferrer" className={cn(base, quiet)}>
          <ShoppingBag className="size-4" />
          Bolt Food
        </a>
      ) : null}
      {links?.glovo ? (
        <a href={links.glovo} target="_blank" rel="noopener noreferrer" className={cn(base, quiet)}>
          <ShoppingBag className="size-4" />
          Glovo
        </a>
      ) : null}
    </div>
  )
}
