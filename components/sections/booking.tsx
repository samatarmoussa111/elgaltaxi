"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { SITE_CONFIG } from "@/lib/config"

type FormState = {
  name: string
  phone: string
  from: string
  to: string
  date: string
  time: string
  passengers: string
  notes: string
}

const initialForm: FormState = {
  name: "",
  phone: "",
  from: "",
  to: "",
  date: "",
  time: "",
  passengers: "1",
  notes: "",
}

export function Booking() {
  const [form, setForm] = useState<FormState>(initialForm)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const target = e.currentTarget ?? e.target
    if (!target?.name) return
    setForm((prev) => ({ ...prev, [target.name]: target.value }))
  }

  const isValid = form.name && form.from && form.to && form.date && form.time

  function handleWhatsApp() {
    const message = `Hello, I'd like to book a ride with Elgal Taxi:

• Name: ${form.name}
• Phone: ${form.phone || "—"}
• From: ${form.from}
• To: ${form.to}
• Date: ${form.date}
• Time: ${form.time}
• Passengers: ${form.passengers}${form.notes ? `\n• Notes: ${form.notes}` : ""}`

    const url = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <section id="booking" className="bg-muted/40 px-4 py-24">
      <div className="mx-auto max-w-2xl">
        <div className="mb-14 text-center">
          <h2 className="font-heading mb-4 text-3xl font-semibold md:text-4xl">
            Book Your Ride
          </h2>
          <p className="text-muted-foreground">
            Fill in your trip details and we'll confirm your booking right away.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Trip Details</CardTitle>
            <CardDescription>
              We'll contact you via WhatsApp or call to confirm within minutes.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 (207) 000-0000"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="from">Pickup Location *</Label>
                <Input
                  id="from"
                  name="from"
                  placeholder="Portland, ME"
                  value={form.from}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="to">Destination *</Label>
                <Input
                  id="to"
                  name="to"
                  placeholder="Boston Logan Airport"
                  value={form.to}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time *</Label>
                <Input
                  id="time"
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label>Passengers</Label>
                <Select
                  value={form.passengers}
                  onValueChange={(val) =>
                    setForm((prev) => ({ ...prev, passengers: val }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 7 }, (_, i) => String(i + 1)).map(
                      (n) => (
                        <SelectItem key={n} value={n}>
                          {n} {n === "1" ? "passenger" : "passengers"}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">
                Additional Notes{" "}
                <span className="text-muted-foreground">(optional)</span>
              </Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="Flight number, amount of luggage, special requests..."
                value={form.notes}
                onChange={handleChange}
                rows={3}
              />
            </div>

            <div className="space-y-3 pt-2">
              <Button
                onClick={handleWhatsApp}
                disabled={!isValid}
                size="lg"
                className="w-full"
              >
                Book via WhatsApp
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Or call us directly at{" "}
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  {SITE_CONFIG.phone}
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
