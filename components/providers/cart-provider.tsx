"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { toast } from "sonner"
import { MAX_QUANTITY } from "@/lib/checkout-schema"
import { lineKey } from "@/lib/pricing"
import type { Dish, DishExtra } from "@/lib/types"
import { useStore } from "./store-provider"

type Line = { dishId: string; quantity: number; extras: string[] }

export type CartLine = Line & {
  /** Dish plus extras, so the same dish with different extras stays two lines. */
  key: string
  dish: Dish | null
  extrasDetail: DishExtra[]
  unitPriceCents: number
  problem: "removed" | "unavailable" | null
}

type Cart = {
  lines: CartLine[]
  count: number
  subtotalCents: number
  hasProblems: boolean
  add: (dish: Dish, quantity?: number, extras?: string[]) => void
  setQuantity: (key: string, quantity: number) => void
  remove: (key: string) => void
  clear: () => void
  removeProblems: () => void
  open: boolean
  setOpen: (open: boolean) => void
  ready: boolean
}

const CartContext = createContext<Cart | null>(null)
const KEY = "sorrel:cart:v1"

/**
 * The cart only stores dish ids, extra ids and quantities. Names and prices
 * always come from the current menu, so a stale cart can never show an old price.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const { dishes } = useStore()
  const [raw, setRaw] = useState<Line[]>([])
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  const loaded = useRef(false)

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]")
      if (Array.isArray(parsed)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
        setRaw(
          parsed
            .filter((l) => typeof l?.dishId === "string" && Number.isInteger(l?.quantity))
            .map((l) => ({
              dishId: l.dishId,
              quantity: Math.min(MAX_QUANTITY, Math.max(1, l.quantity)),
              extras: Array.isArray(l.extras) ? l.extras.filter((e: unknown) => typeof e === "string") : [],
            })),
        )
      }
    } catch {}
    loaded.current = true
    setReady(true)
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY) return
      try {
        setRaw(JSON.parse(e.newValue ?? "[]"))
      } catch {}
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  useEffect(() => {
    if (!loaded.current) return
    try {
      localStorage.setItem(KEY, JSON.stringify(raw))
    } catch {}
  }, [raw])

  const byId = useMemo(() => new Map(dishes.map((d) => [d.id, d])), [dishes])

  const lines = useMemo<CartLine[]>(
    () =>
      raw.map((l) => {
        const dish = byId.get(l.dishId) ?? null
        const extrasDetail = (dish?.extras ?? []).filter((e) => l.extras.includes(e.id))
        const gone = dish ? l.extras.some((id) => !(dish.extras ?? []).some((e) => e.id === id)) : false
        return {
          ...l,
          key: lineKey(l.dishId, l.extras),
          dish,
          extrasDetail,
          unitPriceCents: (dish?.priceCents ?? 0) + extrasDetail.reduce((sum, e) => sum + e.priceCents, 0),
          problem: !dish || gone ? "removed" : !dish.available ? "unavailable" : null,
        }
      }),
    [raw, byId],
  )

  const add = useCallback((dish: Dish, quantity = 1, extras: string[] = []) => {
    if (!dish.available) return
    const key = lineKey(dish.id, extras)
    let capped = false
    setRaw((prev) => {
      const existing = prev.find((l) => lineKey(l.dishId, l.extras) === key)
      if (existing) {
        const next = Math.min(MAX_QUANTITY, existing.quantity + quantity)
        capped = next === MAX_QUANTITY
        return prev.map((l) => (lineKey(l.dishId, l.extras) === key ? { ...l, quantity: next } : l))
      }
      return [...prev, { dishId: dish.id, quantity: Math.min(MAX_QUANTITY, quantity), extras }]
    })
    toast(capped ? `${dish.name} — that's the online maximum` : `${dish.name} added to your order`, {
      id: "cart-add",
      action: { label: "View order", onClick: () => setOpen(true) },
    })
  }, [])

  const setQuantity = useCallback((key: string, quantity: number) => {
    setRaw((prev) =>
      quantity <= 0
        ? prev.filter((l) => lineKey(l.dishId, l.extras) !== key)
        : prev.map((l) =>
            lineKey(l.dishId, l.extras) === key ? { ...l, quantity: Math.min(MAX_QUANTITY, quantity) } : l,
          ),
    )
  }, [])

  const remove = useCallback((key: string) => setRaw((p) => p.filter((l) => lineKey(l.dishId, l.extras) !== key)), [])
  const clear = useCallback(() => setRaw([]), [])
  const removeProblems = useCallback(
    () => setRaw((p) => p.filter((l) => byId.get(l.dishId)?.available)),
    [byId],
  )

  const value = useMemo<Cart>(() => {
    const valid = lines.filter((l) => !l.problem)
    return {
      lines,
      count: valid.reduce((n, l) => n + l.quantity, 0),
      subtotalCents: valid.reduce((n, l) => n + l.quantity * l.unitPriceCents, 0),
      hasProblems: lines.some((l) => l.problem),
      add,
      setQuantity,
      remove,
      clear,
      removeProblems,
      open,
      setOpen,
      ready,
    }
  }, [lines, add, setQuantity, remove, clear, removeProblems, open, ready])

  return <CartContext value={value}>{children}</CartContext>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>")
  return ctx
}
