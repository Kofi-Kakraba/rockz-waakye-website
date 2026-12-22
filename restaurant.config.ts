import type { RestaurantConfig } from "@/lib/restaurant-config"

/**
 * Rockz Waakye — Reggie Rockstone's waakye kitchen at the Accra Tourist
 * Information Centre.
 *
 * Verified from public listings and news reports: name, address, phone and
 * opening hours. The menu, prices and allergens are still the draft set in
 * lib/seed.ts and need the owner's confirmation before launch.
 */
export const restaurant: RestaurantConfig = {
  slug: "rockz-waakye",
  settings: {
    name: "Rockz Waakye",
    tagline: "Reggie Rockstone's waakye, in the heart of Accra",
    description:
      "Waakye from Reggie Rockstone's kitchen at the Accra Tourist Information Centre: rice and beans with gari, shito, wele, egg and your choice of protein. Open from 7am, and round the clock from Friday to Sunday.",
    logoUrl: null,
    phone: "+233 50 050 0501",
    email: "",
    addressLine: "Accra Tourist Information Centre, Myohaung St Ext",
    city: "Accra",
    postcode: "",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Rockz+Waakye+Accra",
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
      sun: { closed: false, open: "00:00", close: "23:59" },
    },
    orderingEnabled: true,
    pickupEnabled: true,
    deliveryEnabled: false,
    deliveryFeeCents: 0,
    deliveryMinimumCents: 0,
    prepMinutes: 20,
    deliveryNote:
      "Call or message ahead for large orders and office packs, and we will have them packed and waiting at the counter.",
    heroTitle: "Waakye, from Reggie Rockstone's kitchen.",
    heroIntro:
      "Rice and beans with gari, shito, wele, egg and your choice of protein, served at the Accra Tourist Information Centre in Cantonments. Open from 7am, and round the clock from Friday to Sunday.",
    storyTitle: "A hiplife legend, a serious pot of waakye.",
    storyBody:
      "Reggie Rockstone is one of the founders of hiplife. Rockz Waakye is what happened when he turned that same attention on waakye: beans cooked down slowly, rice steamed with sorghum leaves for the colour, gari, shito and wele prepared fresh.\n\nThe kitchen sits inside the Accra Tourist Information Centre in Cantonments. It opens at 7am and runs late, and from Friday it does not close again until Monday morning.\n\nThe waakye travels too, packed in glass jars for hotels around the city — a packaging idea that turned heads in 2020 and still keeps the food hot on the way.\n\nOrder at the counter, or call ahead and we will have it ready.",
    instagramUrl: "",
    brandAccent: "#B4341F",
  },
  theme: {
    dark: "#241410",
    darkInk: "#F6ECE2",
  },
  fonts: "editorial",
  images: {
    // Storefront photo from the business's Google listing; replace with the
    // owner's own photography when it arrives.
    story: [
      {
        src: "/images/rockz-storefront.jpg",
        alt: "The yellow Rockz Waakye storefront at the Accra Tourist Information Centre",
      },
    ],
    og: { url: "/images/rockz-storefront.jpg", width: 1600, height: 1200 },
  },
  storyStats: [
    { value: "7am", label: "first pot, Monday to Thursday" },
    { value: "24h", label: "Friday through Sunday" },
    { value: "2023", label: "flagship opened at the centre" },
  ],
}
