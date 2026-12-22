import type { RestaurantConfig } from "@/lib/restaurant-config"

/**
 * Rockz Waakye — first draft.
 *
 * The contact details, hours, story and menu prices are placeholders written
 * for this draft. Replace them with the owner's real details before the site
 * goes live; the menu also carries a DEMO DRAFT note in lib/seed.ts.
 */
export const restaurant: RestaurantConfig = {
  slug: "rockz-waakye",
  settings: {
    name: "Rockz Waakye",
    tagline: "Accra's waakye, hot from the pot",
    description:
      "Waakye cooked fresh every morning in Accra: rice and beans with gari, shito, wele, egg and your choice of protein, for pickup and delivery.",
    logoUrl: null,
    phone: "+233 20 000 0000",
    email: "hello@rockzwaakye.com",
    addressLine: "",
    city: "Accra",
    postcode: "",
    mapUrl: "",
    timezone: "Africa/Accra",
    currency: "GHS",
    locale: "en-GH",
    hours: {
      mon: { closed: false, open: "06:30", close: "15:00" },
      tue: { closed: false, open: "06:30", close: "15:00" },
      wed: { closed: false, open: "06:30", close: "15:00" },
      thu: { closed: false, open: "06:30", close: "15:00" },
      fri: { closed: false, open: "06:30", close: "15:00" },
      sat: { closed: false, open: "07:00", close: "15:00" },
      sun: { closed: true, open: "07:00", close: "14:00" },
    },
    orderingEnabled: true,
    pickupEnabled: true,
    deliveryEnabled: true,
    deliveryFeeCents: 1500,
    deliveryMinimumCents: 6000,
    prepMinutes: 20,
    deliveryNote:
      "Waakye is cooked in the morning and often sells out. Order ahead for pickup, or for delivery around Accra.",
    heroTitle: "Waakye, hot from the pot, every morning.",
    heroIntro:
      "Rice and beans with gari, shito, wele, egg and your choice of protein — cooked fresh daily and packed for pickup or delivery across Accra.",
    storyTitle: "One pot, cooked slow, served hot.",
    storyBody:
      "Rockz Waakye started with one pot and a queue that kept growing. We cook the beans low and slow, steam the rice with sorghum leaves for that deep waakye colour, and make our shito fresh.\n\nEvery plate is built the way you like it: gari, wele, egg, spaghetti, fish or chicken, and as much shito as you can take.\n\nWe serve from early morning until the pot runs out. Order ahead and we will have it packed and waiting.",
    instagramUrl: "",
    brandAccent: "#B4341F",
  },
  theme: {
    dark: "#241410",
    darkInk: "#F6ECE2",
  },
  fonts: "editorial",
  images: {
    story: [],
  },
  storyStats: [
    { value: "6am", label: "first pot on the fire" },
    { value: "5", label: "sides to add" },
    { value: "6 days", label: "cooked fresh each week" },
  ],
}
