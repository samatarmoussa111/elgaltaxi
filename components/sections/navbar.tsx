import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SITE_CONFIG } from "@/lib/config"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-heading text-xl font-semibold tracking-tight">
          {SITE_CONFIG.name}
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground sm:flex">
          <a href="#services" className="transition-colors hover:text-foreground">
            Services
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-foreground">
            How it works
          </a>
        </nav>
        <Button asChild size="sm">
          <a href="#booking">Book a Ride</a>
        </Button>
      </div>
    </header>
  )
}
