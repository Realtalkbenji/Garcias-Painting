import { buttonVariants } from "@/components/ui/button"
import { business } from "@/content"
import { cn } from "cn"

const links = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "How a visit works" },
]

export function SiteHeader() {
  return (
    <header
      id="top"
      className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-3">
          <span
            className="grid size-9 shrink-0 grid-cols-2 overflow-hidden rounded-md"
            aria-hidden="true"
          >
            <span className="bg-[oklch(0.32_0.045_165)]" />
            <span className="bg-[oklch(0.66_0.15_42)]" />
            <span className="col-span-2 h-3 bg-[oklch(0.9_0.025_85)]" />
          </span>
          <span className="leading-tight">
            <span className="font-heading block text-base font-medium tracking-tight">
              {business.shortName}
            </span>
            <span className="text-muted-foreground block text-xs">
              Painting and janitorial
            </span>
          </span>
        </a>
        <nav className="order-3 flex w-full gap-4 text-sm md:order-none md:w-auto">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#request"
          className={cn(
            buttonVariants({
              size: "lg",
              className: "h-10 px-4",
            }),
          )}
        >
          Request a visit
        </a>
      </div>
    </header>
  )
}
