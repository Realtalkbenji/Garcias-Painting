import { Clock, Mail, Phone } from "lucide-react"
import { useSearchParams } from "react-router-dom"
import { PageIntro } from "@/components/PageIntro"
import { QuoteForm } from "@/components/QuoteForm"
import { business, propertyTypes, services, steps, type PropertyType, type ServiceId } from "@/content"

function isServiceId(value: string | null): value is ServiceId {
  return services.some((service) => service.id === value)
}

function isPropertyType(value: string | null): value is PropertyType {
  return propertyTypes.some((type) => type.id === value)
}

export function QuotePage() {
  const [params] = useSearchParams()
  const requestedService = params.get("service")
  const requestedProperty = params.get("property")
  const initialService = isServiceId(requestedService) ? requestedService : undefined
  const initialPropertyType = isPropertyType(requestedProperty) ? requestedProperty : undefined

  return (
    <>
      <PageIntro
        kicker="Request a quote"
        title="Tell us about the job. We'll price it."
        body="Share the basics and we'll call to schedule a visit. Every request goes straight to the owner's inbox."
      />

      <section className="container-site mt-12">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          {/* key forces a fresh form when the ?service= link changes */}
          <QuoteForm
            key={`${initialService ?? "none"}-${initialPropertyType ?? "none"}`}
            initialService={initialService}
            initialPropertyType={initialPropertyType}
          />

          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-[1.75rem] bg-brand p-6 text-brand-foreground">
              <p className="kicker text-white/80">Prefer to talk?</p>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a href={business.phoneHref} className="inline-flex items-center gap-3 font-semibold hover:text-white">
                    <Phone className="size-4 text-white/80" aria-hidden="true" />
                    {business.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${business.email}`} className="inline-flex items-center gap-3 break-all hover:text-white">
                    <Mail className="size-4 shrink-0 text-white/80" aria-hidden="true" />
                    {business.email}
                  </a>
                </li>
                <li className="inline-flex items-start gap-3 text-white/80">
                  <Clock className="mt-0.5 size-4 shrink-0 text-white/80" aria-hidden="true" />
                  {business.hours}
                </li>
              </ul>
            </div>

            <div className="rounded-[1.75rem] border border-border bg-card p-6">
              <p className="kicker text-brand">What happens next</p>
              <ol className="mt-4 space-y-4">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="font-heading grid size-7 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-brand-foreground">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{step.title}</p>
                      <p className="text-muted-foreground mt-0.5 text-sm leading-relaxed">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
