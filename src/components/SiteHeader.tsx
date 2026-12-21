import { Clock, Mail, Menu, Phone, X } from "lucide-react"
import { useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { business, cta, headerNav } from "@/content"
import { cn } from "cn"

export function SiteHeader() {
  const location = useLocation()
  // The menu remembers which path it was opened on, so navigating anywhere
  // closes it without needing an effect.
  const [openedOn, setOpenedOn] = useState<string | null>(null)
  const open = openedOn === location.pathname
  const setOpen = (next: boolean) => setOpenedOn(next ? location.pathname : null)

  return (
    <>
      {/* Utility bar: scrolls away */}
      <div className="hidden text-xs text-foreground/70 md:block">
        <div className="container-site flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={business.phoneHref} className="inline-flex items-center gap-1.5 hover:text-foreground">
              <Phone className="size-3.5" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
            <a href={`mailto:${business.email}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
              <Mail className="size-3.5" aria-hidden="true" />
              {business.email}
            </a>
          </div>
          <p className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden="true" />
            {business.hoursShort}
          </p>
        </div>
      </div>

      {/* Pill navigation: stays pinned */}
      <header id="top" className="sticky top-0 z-40 bg-background/80 backdrop-blur-md">
        <div className="container-site py-3">
          <div className="flex items-center justify-between gap-3 rounded-full border border-border bg-card/95 py-2 pr-2 pl-3 shadow-[0_10px_40px_-20px_oklch(0.26_0.07_258/0.5)] sm:pl-4">
            <Link to="/" className="flex shrink-0 items-center gap-3" aria-label={`${business.name} home`}>
              <img
                src={business.logo.src}
                alt=""
                width={640}
                height={390}
                className="h-10 w-auto sm:h-11"
                decoding="async"
              />
              <span className="hidden leading-tight lg:block">
                <span className="font-heading block text-sm font-bold tracking-tight text-brand-deep">
                  {business.shortName}
                </span>
                <span className="text-muted-foreground block text-[11px]">
                  {business.tagline}
                </span>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {headerNav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-brand-soft text-brand-deep"
                        : "text-foreground/75 hover:bg-muted hover:text-foreground",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={business.phoneHref}
                className="hidden items-center gap-2 rounded-full py-1.5 pr-3 pl-1.5 text-left hover:bg-muted lg:flex"
              >
                <span className="grid size-9 place-items-center rounded-full bg-brand text-brand-foreground">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <span className="leading-tight">
                  <span className="text-muted-foreground block text-[11px]">Call now</span>
                  <span className="block text-sm font-semibold">{business.phoneDisplay}</span>
                </span>
              </a>
              <Link
                to={cta.primary.to}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-10 rounded-full px-4 font-semibold sm:px-5",
                )}
              >
                {cta.primary.label}
              </Link>
              <button
                type="button"
                className="grid size-10 place-items-center rounded-full hover:bg-muted md:hidden"
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen(!open)}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>

          {open && (
            <nav
              id="mobile-nav"
              aria-label="Mobile"
              className="mt-2 rounded-3xl border border-border bg-card p-2 shadow-lg md:hidden"
            >
              {headerNav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "block rounded-2xl px-4 py-3 text-base font-medium",
                      isActive ? "bg-brand-soft text-brand-deep" : "hover:bg-muted",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to={cta.primary.to}
                className={({ isActive }) =>
                  cn(
                    "block rounded-2xl px-4 py-3 text-base font-medium",
                    isActive ? "bg-brand-soft text-brand-deep" : "hover:bg-muted",
                  )
                }
              >
                {cta.primary.label}
              </NavLink>
              <div className="mt-1 grid gap-1 border-t border-border px-4 pt-3 pb-2 text-sm">
                <a href={business.phoneHref} className="inline-flex items-center gap-2">
                  <Phone className="size-4 text-brand" aria-hidden="true" />
                  {business.phoneDisplay}
                </a>
                <a href={`mailto:${business.email}`} className="inline-flex items-center gap-2">
                  <Mail className="size-4 text-brand" aria-hidden="true" />
                  {business.email}
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  )
}
