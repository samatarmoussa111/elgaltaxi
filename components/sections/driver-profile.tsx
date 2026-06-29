import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShieldCheck, Star, MapPin, Clock } from "lucide-react"

const credentials = [
  {
    icon: Star,
    label: "4.9★ on Uber",
    description: "Consistently rated by thousands of passengers",
  },
  {
    icon: ShieldCheck,
    label: "Licensed & insured",
    description: "Fully licensed in the state of Maine",
  },
  {
    icon: MapPin,
    label: "Maine local",
    description: "Knows every road in Portland, Lewiston & Auburn",
  },
  {
    icon: Clock,
    label: "Always on time",
    description: "Punctuality is non-negotiable",
  },
]

export function DriverProfile() {
  return (
    <section className="bg-muted/40 px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div className="relative mx-auto w-full max-w-sm md:mx-0">
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&h=820&fit=crop&q=85&auto=format"
                alt="Abdillahi Moussa — professional driver with 5000+ rides"
                width={700}
                height={820}
                className="w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border bg-background px-6 py-3 shadow-lg">
              <p className="text-center text-sm font-medium">
                Abdillahi Moussa
              </p>
              <p className="text-center text-xs text-muted-foreground">
                Professional Driver · Maine
              </p>
            </div>
          </div>

          <div className="pt-8 md:pt-0">
            <Badge variant="outline" className="mb-6">
              Meet your driver
            </Badge>
            <h2 className="font-heading mb-4 text-3xl font-semibold md:text-4xl">
              5,000+ rides.
              <br />
              Zero compromises.
            </h2>
            <p className="mb-8 text-base leading-relaxed text-muted-foreground">
              Before launching Elgal Taxi, Abdillahi completed over 5,000 rides
              on Uber across Maine — earning a 4.9-star rating built on
              punctuality, safety, and professionalism. He knows the roads, the
              airports, and what it means to make every passenger feel at ease.
            </p>

            <Separator className="mb-8" />

            <div className="grid gap-5 sm:grid-cols-2">
              {credentials.map(({ icon: Icon, label, description }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="mt-0.5 shrink-0 rounded-lg bg-primary/10 p-2">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{label}</p>
                    <p className="text-xs text-muted-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
