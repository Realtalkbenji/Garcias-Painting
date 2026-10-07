import { buttonVariants } from "@/components/ui/button"
import { janitorial, painting } from "@/content"
import { cn } from "cn"

export function Hero() {
  return (
    <section className="border-b border-[oklch(0.24_0.03_165)] bg-[oklch(0.28_0.04_165)] text-[oklch(0.96_0.015_90)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[oklch(0.82_0.04_165)] uppercase">
            Homes, storefronts, and small offices
          </p>
          <h1 className="font-heading mt-4 max-w-xl text-5xl leading-[0.95] font-medium tracking-tight text-balance sm:text-6xl">
            Paint the room. Keep it ready.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[oklch(0.9_0.02_90)]">
            Gacias paints interiors and exteriors, then keeps the same spaces
            on a cleaning schedule. One visit can cover both.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#request"
              className={cn(
                buttonVariants({
                  className:
                    "h-11 bg-[oklch(0.96_0.015_90)] px-5 text-[oklch(0.28_0.04_165)] hover:bg-white",
                }),
              )}
            >
              Request a visit
            </a>
            <a
              href="#services"
              className={cn(
                buttonVariants({
                  variant: "outline",
                  className:
                    "h-11 border-[oklch(0.78_0.03_165)] bg-transparent px-5 text-[oklch(0.96_0.015_90)] hover:bg-white/10 hover:text-[oklch(0.96_0.015_90)]",
                }),
              )}
            >
              See services
            </a>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <a
            href={`#${painting.id}`}
            className="rounded-2xl bg-[oklch(0.96_0.014_88)] p-5 text-[oklch(0.25_0.02_60)] transition-transform hover:-translate-y-0.5"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-[oklch(0.52_0.12_42)] uppercase">
              {painting.kicker}
            </p>
            <p className="font-heading mt-2 text-3xl">{painting.title}</p>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {painting.summary}
            </p>
          </a>
          <a
            href={`#${janitorial.id}`}
            className="rounded-2xl bg-[oklch(0.9_0.03_85)] p-5 text-[oklch(0.25_0.02_60)] transition-transform hover:-translate-y-0.5"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-[oklch(0.38_0.05_165)] uppercase">
              {janitorial.kicker}
            </p>
            <p className="font-heading mt-2 text-3xl">{janitorial.title}</p>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {janitorial.summary}
            </p>
          </a>
        </div>
      </div>
    </section>
  )
}
