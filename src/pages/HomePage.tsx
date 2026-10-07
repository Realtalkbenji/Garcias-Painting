import { ArrowRight, Building2, Check, Home } from "lucide-react"
import { Link } from "react-router-dom"
import { CtaBand } from "@/components/CtaBand"
import { HeroBanner } from "@/components/HeroBanner"
import { SectionHeading } from "@/components/SectionHeading"
import { ServiceIcon } from "@/components/ServiceIcon"
import { buttonVariants } from "@/components/ui/button"
import { about, audiences, business, services, stats, steps } from "@/content"
import { cn } from "cn"

const audienceIcons = { commercial: Building2, residential: Home } as const

export function HomePage() {
  return (
    <>
      <HeroBanner
        image={{
          src: "/images/power-washing.jpg",
          alt: "A Garcia's technician power washing a walkway outside a Bay Area apartment building",
          focus: "right",
        }}
        kicker={`${business.yearsInBusiness}+ years in the Bay Area`}
        title="Say goodbye to tired paint, dirt & dull surfaces."
        body="Power washing, reglazing, painting, cleaning, and carpet care for commercial buildings and homes. One crew, one call, one standard."
      />

      {/* Who we serve */}
      <section className="container-site mt-24" aria-labelledby="audiences-title">
        <SectionHeading
          kicker="Who we serve"
          title="Commercial and residential, with the same crew and the same standard."
          id="audiences-title"
          body="Property managers get recurring schedules and one point of contact. Homeowners get clear pricing and a walkthrough before we leave."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {audiences.map((audience) => {
            const Icon = audienceIcons[audience.id]
            return (
              <article
                key={audience.id}
                className="group relative overflow-hidden rounded-[2rem] border border-border bg-card p-7 transition-shadow hover:shadow-[0_30px_60px_-40px_oklch(0.26_0.07_258/0.5)] sm:p-8"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-heading mt-5 text-2xl font-bold">{audience.title}</h3>
                <p className="text-muted-foreground mt-3 leading-relaxed">{audience.body}</p>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {audience.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/quote?property=${audience.id}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline-offset-4 hover:underline"
                >
                  Get a {audience.title.toLowerCase()} quote
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      {/* Services */}
      <section className="container-site mt-24" aria-labelledby="services-title">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            kicker="Services"
            title="Five services under one roof."
            id="services-title"
            body="Everything a property needs to look its best, from the parking lot to the bathtub."
          />
          <Link
            to="/services"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 shrink-0 rounded-full px-5")}
          >
            See all services
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Link
              key={service.id}
              to={`/services#${service.id}`}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_30px_60px_-40px_oklch(0.26_0.07_258/0.6)]",
                index === 0 && "sm:col-span-2 lg:col-span-1",
              )}
            >
              <span className="grid size-11 place-items-center rounded-xl bg-brand text-brand-foreground">
                <ServiceIcon icon={service.icon} />
              </span>
              <h3 className="font-heading mt-5 text-xl font-bold">{service.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{service.short}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                Learn more
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
          <div className="flex flex-col justify-between rounded-[1.75rem] bg-brand-soft p-6">
            <p className="font-heading text-xl font-bold text-brand-deep">Not sure what you need?</p>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              Describe the property and we'll recommend the right mix. Many jobs combine two or three services in one visit.
            </p>
            <a
              href={business.phoneHref}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline-offset-4 hover:underline"
            >
              Call {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="container-site mt-24" aria-labelledby="about-title">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-50px_oklch(0.26_0.07_258/0.7)]">
              <img
                src="/images/painting-hallway.jpg"
                alt="A Garcia's painter rolling a fresh coat onto an apartment hallway wall"
                width={928}
                height={1152}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -right-3 -bottom-5 rounded-3xl bg-brand px-5 py-4 text-brand-foreground shadow-xl sm:-right-6">
              <p className="font-heading text-3xl font-bold leading-none">{stats[0].value}</p>
              <p className="mt-1 text-xs font-medium text-brand-foreground/80">{stats[0].label}</p>
            </div>
          </div>
          <div>
            <SectionHeading kicker={about.kicker} title={about.title} id="about-title" />
            <div className="text-muted-foreground mt-5 space-y-4 leading-relaxed">
              {about.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {about.points.map((point) => (
                <li key={point} className="flex items-start gap-3 rounded-2xl bg-muted px-4 py-3 text-sm font-medium">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container-site mt-24" aria-labelledby="process-title">
        <SectionHeading
          kicker="How it works"
          title="From first call to final walkthrough."
          id="process-title"
          align="center"
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative rounded-[1.75rem] border border-border bg-card p-6">
              <span className="font-heading text-sm font-bold text-brand-foreground">
                <span className="inline-grid size-9 place-items-center rounded-full bg-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <h3 className="font-heading mt-4 text-lg font-bold">{step.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />
    </>
  )
}
