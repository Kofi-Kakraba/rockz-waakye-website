import type { RestaurantConfig } from "@/lib/restaurant-config"

/**
 * Rockz Waakye — Reggie Rockstone's waakye and bar.
 *
 * Brand colours, menu, branches and contacts follow the Rockz Waakye
 * instruction kit. Contacts and hours are the published ones; the delivery app
 * prices there run higher than in-house, so the menu shows in-house prices.
 */
export const restaurant: RestaurantConfig = {
  slug: "rockz-waakye",
  settings: {
    name: "Rockz Waakye",
    tagline: "Banana-leaf waakye, all night in Accra",
    description:
      "Rockz Waakye wraps authentic Ghanaian waakye in banana leaves, pours cocktails and plays hiplife until late. Cantonments and East Legon, Accra.",
    logoUrl: null,
    phone: "+233 50 050 0501",
    email: "",
    addressLine: "Osu Ave Extension, opposite Afrikiko",
    city: "Accra",
    postcode: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Rockz+Waakye+Cantonments+Accra",
    timezone: "Africa/Accra",
    currency: "GHS",
    locale: "en-GH",
    hours: {
      mon: { closed: false, open: "07:00", close: "22:00" },
      tue: { closed: false, open: "07:00", close: "22:00" },
      wed: { closed: false, open: "07:00", close: "22:00" },
      thu: { closed: false, open: "07:00", close: "22:00" },
      fri: { closed: false, open: "00:00", close: "23:59" },
      sat: { closed: false, open: "00:00", close: "23:59" },
      sun: { closed: false, open: "00:00", close: "06:00" },
    },
    orderingEnabled: false,
    pickupEnabled: true,
    deliveryEnabled: false,
    deliveryFeeCents: 0,
    deliveryMinimumCents: 0,
    prepMinutes: 20,
    deliveryNote: "Delivery runs through Bolt Food and Glovo. Call or WhatsApp for pickup and bulk orders.",
    heroTitle: "Waakye in banana leaf, served until the sun comes up.",
    heroIntro:
      "Ghanaian waakye wrapped the traditional way, signature travel jars for the flight home, cocktails at the bar and live hiplife sets on weekends. Cantonments and East Legon.",
    storyTitle: "From Rockstone's Office to Rockz Waakye.",
    storyBody:
      "Rockz Waakye brings together authentic Ghanaian waakye wrapped in traditional banana leaves (and signature travel jars) with vibrant nightlife, live DJs and celebrity hospitality in Accra.\n\nIt started in November 2009 as Rockstone's Office, founded by hiplife pioneer Reggie Rockstone, and was registered independently as RockzWaakye in August 2021.\n\nThe original branch sits on Osu Ave Extension in Cantonments, opposite Afrikiko and near Jubilee House. The East Legon branch on Sunflower Street never closes.\n\nOrder at the counter, send a message, or find us on Bolt Food and Glovo.",
    instagramUrl: "https://www.instagram.com/rockzwaakye/",
    brandAccent: "#FFD100",
  },
  theme: {
    dark: "#111111",
    darkInk: "#F5F5F0",
    leaf: "#1E6B3A",
  },
  fonts: "editorial",
  images: {
    story: [
      {
        src: "/images/rockz/hero-waakye.jpg",
        alt: "Waakye served in a banana leaf with boiled egg and shito at Rockz Waakye",
      },
    ],
    og: { url: "/images/rockz/hero-waakye.jpg", width: 828, height: 516 },
  },
  storyStats: [
    { value: "2009", label: "opened as Rockstone's Office" },
    { value: "2021", label: "registered as RockzWaakye" },
    { value: "24h", label: "weekends in East Legon" },
  ],
  branches: [
    {
      name: "Cantonments — Flagship",
      address: "Osu Ave Extension",
      landmark: "Opposite Afrikiko, near Jubilee House",
      hours: "Mon–Thu 7:00–22:00 · Fri–Sat 24 hours · Sun 00:00–06:00",
      phones: ["050 050 0501", "024 449 6969"],
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Rockz+Waakye+Cantonments+Accra",
    },
    {
      name: "East Legon",
      address: "Sunflower Street, East Legon",
      plusCode: "JVQ2+29R",
      hours: "Open 24 hours, every day",
      phones: ["056 069 2942", "026 110 3749"],
      mapUrl: "https://www.google.com/maps/search/?api=1&query=RockzWaakye+East+Legon",
    },
  ],
  orderLinks: {
    whatsapp: "233500500501",
    boltFood: "https://food.bolt.eu/en/137-accra/p/262539-rockzwaakye-east-legon/",
    glovo: "https://glovoapp.com/gh/en/accra/",
  },
}
