import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react"
import { Link } from "react-router-dom"
import { PageIntro } from "@/components/PageIntro"
import { SectionHeading } from "@/components/SectionHeading"
import { buttonVariants } from "@/components/ui/button"
import { business, cta, steps } from "@/content"
import { cn } from "cn"

export function ContactPage() {
  const channels = [
    {
      icon: Phone,
      label: "Call or text",
      value: business.phoneDisplay,
      href: business.phoneHref,
      note: "Fastest way to reach us during business hours.",
    },
    {
      icon: Mail,
      label: "Email",
      value: business.email,
      href: `mailto:${business.email}`,
      note: "Send photos and square footage for a faster quote.",
    },
    {
      icon: Clock,
      label: "Hours",
      value: business.hours,
      note: "Commercial jobs can be scheduled after hours and on weekends.",
    },
    {
      icon: MapPin,
      label: "Service area",
      value: business.serviceArea,
      note: "Based on the Peninsula. We travel across the Bay.",
    },
  ]

  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Talk to a person, not a phone tree."
        body="Call, email, or send a quote request. We answer during business hours and return every message within one business day."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={business.phoneHref}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 rounded-full bg-white px-6 text-base font-semibold text-brand-deep hover:bg-brand-soft",
            )}
          >
            <Phone className="size-4" aria-hidden="true" />
            {business.phoneDisplay}
          </a>
          <Link
            to={cta.primary.to}
            className={cn(
              buttonVariants({ variant: "ghost", size: "lg" }),
              "h-12 rounded-full border border-white/25 px-6 text-base text-brand-foreground hover:bg-white/10 hover:text-brand-foreground",
            )}
          >
            {cta.primary.label}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </PageIntro>

      <section className="container-site mt-12" aria-label="Ways to reach us">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel) => {
            const Icon = channel.icon
            const content = (
              <>
                <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="text-muted-foreground mt-5 text-xs font-semibold tracking-[0.14em] uppercase">
                  {channel.label}
                </p>
                <p className="font-heading mt-1.5 text-lg font-bold break-words">{channel.value}</p>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{channel.note}</p>
              </>
            )
            return channel.href ? (
              <a
                key={channel.label}
                href={channel.href}
                className="rounded-[1.75rem] border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_30px_60px_-40px_oklch(0.26_0.07_258/0.6)]"
              >
                {content}
              </a>
            ) : (
              <div key={channel.label} className="rounded-[1.75rem] border border-border bg-card p-6">
                {content}
              </div>
            )
          })}
        </div>
      </section>

      <section className="container-site mt-24" aria-labelledby="expect-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            kicker="What to expect"
            title="A quick call, a site visit, and a written quote."
            id="expect-title"
            body="No pressure and no vague estimates. We look at the property before we put a number on it."
          />
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-[1.5rem] bg-muted p-5">
                <span className="font-heading text-xs font-bold text-brand">
                  Step {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading mt-2 text-base font-bold">{step.title}</h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-site mt-24">
        <div className="grid gap-6 rounded-[2rem] bg-brand-soft p-8 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="font-heading text-2xl font-bold text-brand-deep sm:text-3xl">
              Have the details ready? Skip the call.
            </h2>
            <p className="text-muted-foreground mt-3 leading-relaxed">
              The quote form takes about two minutes and lands straight in our inbox. We'll call you back to schedule the visit.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <Link
              to={cta.primary.to}
              className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base font-semibold")}
            >
              {cta.primary.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
