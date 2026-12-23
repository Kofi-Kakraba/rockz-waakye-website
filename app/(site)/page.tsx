import { Hero } from "@/components/site/hero"
import { Showcase } from "@/components/site/showcase"
import { MenuSection } from "@/components/site/menu-section"
import { TravelJar } from "@/components/site/travel-jar"
import { Nightlife } from "@/components/site/nightlife"
import { Locations } from "@/components/site/locations"
import { Story } from "@/components/site/story"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Showcase />
      <MenuSection />
      <TravelJar />
      <Nightlife />
      <Locations />
      <Story />
    </>
  )
}
