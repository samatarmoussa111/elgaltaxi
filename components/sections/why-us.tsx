import { Clock, ShieldCheck, DollarSign, Headphones } from "lucide-react"

const reasons = [
  {
    icon: Clock,
    title: "Always on time",
    description:
      "We track your flight or appointment and plan accordingly — no waiting, no stress.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & reliable",
    description:
      "Licensed, insured, and experienced driver with years on Maine roads.",
  },
  {
    icon: DollarSign,
    title: "Fixed rates",
    description:
      "No surge pricing, no hidden fees. You know the price before you book.",
  },
  {
    icon: Headphones,
    title: "24/7 support",
    description:
      "Early morning flights or late-night arrivals — we are always there for you.",
  },
]

export function WhyUs() {
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <h2 className="font-heading mb-4 text-3xl font-semibold md:text-4xl">
            Why Choose Elgal Taxi?
          </h2>
          <p className="text-muted-foreground">
            More than just a ride — a service you can count on.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col items-center text-center md:items-start md:text-left">
              <div className="mb-4 rounded-xl bg-primary/10 p-3">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-heading mb-2 font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
