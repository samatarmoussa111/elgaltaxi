import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SITE_CONFIG } from "@/lib/config"

const stats = [
  { value: "5,000+", label: "Rides completed" },
  { value: "4.9★", label: "Uber rating" },
  { value: "24/7", label: "Available" },
]

export function Hero() {
  return (
    <section className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <Badge variant="outline" className="mb-6">
              Portland · Lewiston · Auburn, Maine
            </Badge>
            <h1 className="font-heading mb-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Maine's Most
              <br />
              Trusted Taxi
              <br />
              Service
            </h1>
            <p className="mb-10 max-w-md text-base text-muted-foreground md:text-lg">
              Airport transfers and city-to-city trips across Maine — driven by
              a certified professional with over 5,000 rides.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href="#booking">Book a Ride</a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <a href="#services">Our Services</a>
              </Button>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1609166156634-628d3a47a5d5?w=700&h=820&fit=crop&q=85&auto=format"
                  alt="Yellow taxi on a snowy road in Maine"
                  width={700}
                  height={820}
                  className="w-full object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-xl border bg-background p-4 shadow-lg">
                <p className="font-heading text-2xl font-bold">5,000+</p>
                <p className="text-xs text-muted-foreground">rides on Uber</p>
              </div>
              <div className="absolute -top-5 -right-5 rounded-xl border bg-background p-4 shadow-lg">
                <p className="font-heading text-2xl font-bold">4.9★</p>
                <p className="text-xs text-muted-foreground">average rating</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <Separator />
          <div className="grid grid-cols-3 gap-4 pt-12 text-center">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <p className="font-heading text-2xl font-semibold sm:text-3xl">
                  {value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
