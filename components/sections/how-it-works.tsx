const steps = [
  {
    number: "01",
    title: "Create your account",
    description:
      "Sign up in 30 seconds — no credit card, no commitment. Your account keeps all your trips in one place.",
  },
  {
    number: "02",
    title: "Book your ride",
    description:
      "Choose your pickup, destination, date and time. Your request goes directly to Abdillahi, who confirms within minutes.",
  },
  {
    number: "03",
    title: "We show up on time",
    description:
      "Your driver arrives ready, on time, every time. Track your booking status live from your dashboard.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-muted/40 px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <h2 className="font-heading mb-4 text-3xl font-semibold md:text-4xl">
            As Simple as It Gets
          </h2>
          <p className="text-muted-foreground">
            No apps to download. No complicated steps.
          </p>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          {steps.map(({ number, title, description }) => (
            <div
              key={number}
              className="flex flex-col items-center text-center md:items-start md:text-left"
            >
              <span className="font-heading mb-4 text-7xl font-bold leading-none text-primary/20">
                {number}
              </span>
              <h3 className="font-heading mb-2 text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
