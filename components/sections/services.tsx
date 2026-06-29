import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Plane, MapPin } from "lucide-react"

const services = [
  {
    icon: Plane,
    title: "Airport & Station Transfers",
    description:
      "Reliable rides to and from Portland Jetport (PWM), Boston Logan (BOS), and all bus & train stations across Maine.",
    points: [
      "Flight tracking — we adjust to your schedule",
      "Meet & greet at the terminal",
      "Luggage assistance included",
    ],
    image:
      "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&h=480&fit=crop&q=80&auto=format",
    imageAlt: "Passenger with luggage at airport terminal",
  },
  {
    icon: MapPin,
    title: "City-to-City Trips",
    description:
      "Comfortable long-distance rides between Portland, Lewiston, Auburn — and anywhere else in Maine. Fixed price, no surprises.",
    points: [
      "Portland ↔ Lewiston ↔ Auburn",
      "Any destination in Maine",
      "Fixed rate agreed before departure",
    ],
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=480&fit=crop&q=80&auto=format",
    imageAlt: "Open road through New England fall foliage",
  },
]

export function Services() {
  return (
    <section id="services" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <h2 className="font-heading mb-4 text-3xl font-semibold md:text-4xl">
            Our Services
          </h2>
          <p className="text-muted-foreground">
            Two services. One goal — getting you there on time.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map(({ icon: Icon, title, description, points, image, imageAlt }) => (
            <Card key={title} className="overflow-hidden p-0">
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-lg bg-background/90 p-2 backdrop-blur-sm">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
              </div>
              <CardHeader className="pt-5">
                <CardTitle className="font-heading text-xl">{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
