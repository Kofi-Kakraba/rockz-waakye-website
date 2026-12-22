import type { Metadata, Viewport } from "next"
import { Toaster } from "sonner"
import { getStorefrontData } from "@/lib/data/storefront"
import { FONT_PAIRS } from "@/lib/fonts"
import { themeStyle } from "@/lib/restaurant-config"
import { restaurant } from "@/restaurant.config"
import "./globals.css"

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getStorefrontData()
  const title = `${settings.name} — ${settings.tagline}`
  return {
    metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
    title: { default: title, template: `%s · ${settings.name}` },
    description: settings.description,
    openGraph: {
      title,
      description: settings.description,
      type: "website",
      ...(restaurant.images.og
        ? {
            images: [
              {
                url: restaurant.images.og.url,
                width: restaurant.images.og.width,
                height: restaurant.images.og.height,
              },
            ],
          }
        : {}),
    },
  }
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = FONT_PAIRS[restaurant.fonts]
  return (
    <html
      lang={restaurant.settings.locale}
      className={`${fonts.display.variable} ${fonts.body.variable} antialiased`}
      style={themeStyle(restaurant)}
    >
      <body className="min-h-svh">
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            classNames: {
              toast: "!rounded-2xl !bg-ink !text-paper !border-0 !shadow-xl",
              actionButton: "!bg-paper !text-ink !rounded-full !font-medium",
            },
          }}
        />
      </body>
    </html>
  )
}
