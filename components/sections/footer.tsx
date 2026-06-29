import { Separator } from "@/components/ui/separator"
import { SITE_CONFIG } from "@/lib/config"

export function Footer() {
  return (
    <footer className="px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-start">
          <div>
            <p className="font-heading text-xl font-semibold">{SITE_CONFIG.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{SITE_CONFIG.tagline}</p>
          </div>
          <div className="flex flex-col items-center gap-1 text-sm sm:items-end">
            <p className="text-muted-foreground">
              Portland · Lewiston · Auburn, ME
            </p>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="font-medium underline underline-offset-4 transition-colors hover:text-muted-foreground"
            >
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
        <Separator className="my-8" />
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
