import { ArrowUpRight, Phone } from "lucide-react"
import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { business, cta } from "@/content"
import { cn } from "cn"

type CtaBandProps = {
  title?: string
  body?: string
}

export function CtaBand({
  title = "Ready to get started?",
  body = "Tell us about the property and we'll send a written quote. Commercial accounts can set up recurring service in one call.",
}: CtaBandProps) {
  return (
    <section className="container-site mt-24">
      <div className="relative overflow-hidden rounded-[2.25rem] bg-brand px-6 py-12 text-brand-foreground sm:rounded-[2.5rem] sm:px-10 lg:px-14 lg:py-14">
        <svg
          aria-hidden="true"
          viewBox="0 0 300 200"
          preserveAspectRatio="xMaxYMid slice"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-1/2"
        >
          <path
            d="M 150 -20 C 80 40 90 120 180 140 C 240 156 250 220 330 220 L 330 -20 Z"
            fill="oklch(0.40 0.09 258)"
          />
        </svg>
        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="font-heading text-3xl font-bold text-balance sm:text-4xl">{title}</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-brand-foreground/80">{body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link
              to={cta.primary.to}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-full bg-white px-6 text-base font-semibold text-brand hover:bg-brand-soft",
              )}
            >
              {cta.primary.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={business.phoneHref}
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "h-12 rounded-full border border-white/25 px-6 text-base font-semibold text-brand-foreground hover:bg-white/10 hover:text-brand-foreground",
              )}
            >
              <Phone className="size-4" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
