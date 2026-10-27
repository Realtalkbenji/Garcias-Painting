import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react"
import { Link } from "react-router-dom"
import { ContactForm } from "@/components/ContactForm"
import { PageIntro } from "@/components/PageIntro"
import { SectionHeading } from "@/components/SectionHeading"
import { buttonVariants } from "@/components/ui/button"
import { business, cta, steps } from "@/content"
import { cn } from "cn"

export function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Talk to a person, not a phone tree."
        body="Fill out the form and it goes straight to our inbox. We answer during business hours and return every message within one business day."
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

      <section className="container-site mt-12" aria-label="Send a message">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <ContactForm />

          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-[1.75rem] bg-brand p-6 text-brand-foreground">
              <p className="kicker text-gold">Prefer to talk?</p>
              <ul className="mt-4 space-y-4 text-sm">
                <li>
                  <a href={business.phoneHref} className="inline-flex items-center gap-3 font-semibold hover:text-gold">
                    <Phone className="size-4 text-gold" aria-hidden="true" />
                    {business.phoneDisplay}
                  </a>
                </li>
                <li className="inline-flex items-start gap-3 break-all">
                  <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{business.email}</span>
                </li>
                <li className="inline-flex items-start gap-3 text-brand-foreground/80">
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  {business.hours}
                </li>
                <li className="inline-flex items-start gap-3 text-brand-foreground/80">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  {business.serviceArea}
                </li>
              </ul>
            </div>
          </aside>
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
    </>
  )
}
