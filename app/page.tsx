import type { Metadata } from "next"
import { Navbar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { DriverProfile } from "@/components/sections/driver-profile"
import { Services } from "@/components/sections/services"
import { HowItWorks } from "@/components/sections/how-it-works"
import { WhyUs } from "@/components/sections/why-us"
import { Booking } from "@/components/sections/booking"
import { Footer } from "@/components/sections/footer"

export const metadata: Metadata = {
  title: "Elgal Taxi | Reliable Rides in Maine",
  description:
    "Professional taxi service in Portland, Lewiston & Auburn. Airport transfers and city-to-city trips by a certified driver with 5,000+ rides.",
}

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DriverProfile />
        <Services />
        <HowItWorks />
        <WhyUs />
        <Booking />
      </main>
      <Footer />
    </>
  )
}
