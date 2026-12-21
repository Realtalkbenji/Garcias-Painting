import { ArrowUpRight, Building2 } from "lucide-react"
import { Navigate } from "react-router-dom"
import { portalProperties } from "@/content"
import { isPortalLoggedIn } from "@/lib/portal-session"

export function PortalDashboardPage() {
  if (!isPortalLoggedIn()) {
    return <Navigate to="/portal" replace />
  }

  return (
    <section className="container-site py-12 sm:py-16 lg:py-20">
      <div className="max-w-2xl">
        <p className="kicker text-brand">Portal</p>
        <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Property Work Portal
        </h1>
        <p className="text-muted-foreground mt-4 text-base leading-relaxed sm:text-lg">
          Select a property to view recent work.
        </p>
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {portalProperties.map((property) => (
          <li key={property.name}>
            <a
              href={property.timelineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between rounded-[1.75rem] border border-border bg-card p-6 shadow-[0_18px_50px_-36px_oklch(0.26_0.07_258/0.55)] transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-brand/20 hover:shadow-[0_24px_60px_-32px_oklch(0.26_0.07_258/0.45)] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <Building2 className="size-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="size-4 text-muted-foreground transition-colors group-hover:text-brand"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-8">
                <h2 className="font-heading text-xl font-bold tracking-tight text-brand-deep">
                  {property.name}
                </h2>
                <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  View Timeline
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </p>
              </div>
              <span className="sr-only">Opens the work timeline for {property.name} in a new tab</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
