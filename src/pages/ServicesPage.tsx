import { ArrowUpRight, Building2, Check, Home } from "lucide-react"
import { useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { CtaBand } from "@/components/CtaBand"
import { PageIntro } from "@/components/PageIntro"
import { ServiceIcon } from "@/components/ServiceIcon"
import { buttonVariants } from "@/components/ui/button"
import { services, type Service } from "@/content"
import { cn } from "cn"

function useScrollToHash() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    if (target) {
      // Let the page paint before scrolling so the offset is right.
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }))
    }
  }, [hash])
}

function OfferingList({
  title,
  icon: Icon,
  items,
  tone,
}: {
  title: string
  icon: typeof Building2
  items: string[]
  tone: "brand" | "gold"
}) {
  return (
    <div
      className={cn(
        "rounded-[1.5rem] p-5",
        tone === "brand" ? "bg-brand-soft" : "bg-accent",
      )}
    >
      <p
        className={cn(
          "inline-flex items-center gap-2 text-sm font-bold",
          tone === "brand" ? "text-brand-deep" : "text-gold-foreground",
        )}
      >
        <Icon className="size-4" aria-hidden="true" />
        {title}
      </p>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5">
            <Check
              className={cn(
                "mt-0.5 size-4 shrink-0",
                tone === "brand" ? "text-brand" : "text-gold-foreground",
              )}
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ServiceSection({ service, flip }: { service: Service; flip: boolean }) {
  return (
    <article
      id={service.id}
      aria-labelledby={`${service.id}-title`}
      className="scroll-mt-28 grid gap-8 rounded-[2rem] border border-border bg-card p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-10"
    >
      <div className={cn("flex flex-col", flip && "lg:order-2")}>
        <span className="grid size-12 place-items-center rounded-2xl bg-brand text-brand-foreground">
          <ServiceIcon icon={service.icon} className="size-6" />
        </span>
        <h2 id={`${service.id}-title`} className="font-heading mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
          {service.title}
        </h2>
        <p className="text-muted-foreground mt-4 leading-relaxed">{service.summary}</p>
        {service.image ? (
          <img
            src={service.image.src}
            alt={service.image.alt}
            width={1200}
            height={670}
            loading="lazy"
            decoding="async"
            className="mt-6 aspect-[16/10] w-full rounded-[1.5rem] object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="relative mt-6 flex aspect-[16/10] w-full items-end overflow-hidden rounded-[1.5rem] bg-brand-deep p-6"
          >
            <svg
              viewBox="0 0 400 250"
              preserveAspectRatio="xMaxYMid slice"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="M 230 -20 C 160 40 170 130 250 170 C 310 200 290 270 380 270 L 420 270 L 420 -20 Z"
                fill="oklch(0.40 0.09 258)"
              />
              <path
                d="M 310 -20 C 270 40 280 110 340 140 C 380 160 390 220 420 230 L 420 -20 Z"
                fill="oklch(0.46 0.10 258)"
                opacity="0.7"
              />
            </svg>
            <ServiceIcon icon={service.icon} className="relative size-20 text-gold" />
          </div>
        )}
        <Link
          to={`/quote?service=${service.id}`}
          className={cn(buttonVariants({ size: "lg" }), "mt-6 h-11 w-fit rounded-full px-5 font-semibold")}
        >
          Get a {service.title.toLowerCase()} quote
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className={cn("grid content-center gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2", flip && "lg:order-1")}>
        <OfferingList title="Commercial" icon={Building2} items={service.commercial} tone="brand" />
        <OfferingList title="Residential" icon={Home} items={service.residential} tone="gold" />
      </div>
    </article>
  )
}

export function ServicesPage() {
  useScrollToHash()

  return (
    <>
      <PageIntro
        kicker="Services"
        title="Everything a property needs to look its best."
        body="Five services, each available for commercial buildings and homes. Pick one, or combine several in a single visit."
      >
        <nav aria-label="Jump to a service" className="flex flex-wrap gap-2">
          {services.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur hover:bg-white/20"
            >
              <ServiceIcon icon={service.icon} className="size-4" />
              {service.title}
            </a>
          ))}
        </nav>
      </PageIntro>

      <div className="container-site mt-12 space-y-8">
        {services.map((service, index) => (
          <ServiceSection key={service.id} service={service} flip={index % 2 === 1} />
        ))}
      </div>

      <CtaBand
        title="Need more than one service?"
        body="Most commercial turnovers combine paint, reglazing, cleaning, and carpet. Tell us the scope and we'll quote the whole job."
      />
    </>
  )
}
