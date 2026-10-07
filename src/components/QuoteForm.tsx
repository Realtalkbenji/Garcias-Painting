import { CheckCircle2, Loader2 } from "lucide-react"
import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { business, propertyTypes, services, type PropertyType, type ServiceId } from "@/content"
import {
  buildMailto,
  serviceTitles,
  submitQuote,
  type QuoteRequest,
  type SubmitResult,
} from "@/lib/submit-quote"
import { cn } from "cn"

type FieldName = "name" | "phone" | "email" | "propertyType" | "services"
type FieldErrors = Partial<Record<FieldName, string>>

const emptyRequest: QuoteRequest = {
  name: "",
  phone: "",
  email: "",
  propertyType: "",
  services: [],
  location: "",
  message: "",
  company: "",
}

function validate(request: QuoteRequest): FieldErrors {
  const errors: FieldErrors = {}
  if (request.name.trim().length < 2) {
    errors.name = "Please add your name."
  }
  const digits = request.phone.replace(/\D/g, "")
  if (digits.length === 0) {
    errors.phone = "Please add a phone number we can call."
  } else if (digits.length < 7) {
    errors.phone = "That phone number looks too short."
  }
  if (request.email.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.email.trim())) {
    errors.email = "That email address doesn't look right."
  }
  if (request.propertyType === "") {
    errors.propertyType = "Choose commercial or residential."
  }
  if (request.services.length === 0) {
    errors.services = "Pick at least one service."
  }
  return errors
}

type QuoteFormProps = {
  /** Pre-select a service, e.g. when arriving from a service card. */
  initialService?: ServiceId
  /** Pre-select commercial or residential, e.g. from the audience cards. */
  initialPropertyType?: PropertyType
}

export function QuoteForm({ initialService, initialPropertyType }: QuoteFormProps) {
  const [request, setRequest] = useState<QuoteRequest>(() => ({
    ...emptyRequest,
    services: initialService ? [initialService] : [],
    propertyType: initialPropertyType ?? "",
  }))
  const [errors, setErrors] = useState<FieldErrors>({})
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState<{ outcome: SubmitResult; sent: QuoteRequest } | null>(null)

  function update<K extends keyof QuoteRequest>(key: K, value: QuoteRequest[K]) {
    setRequest((current) => ({ ...current, [key]: value }))
    if (key in errors) {
      setErrors((current) => ({ ...current, [key]: undefined }))
    }
  }

  function toggleService(id: ServiceId) {
    const next = request.services.includes(id)
      ? request.services.filter((item) => item !== id)
      : [...request.services, id]
    update("services", next)
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(request)
    setErrors(nextErrors)
    const firstInvalid = (Object.keys(nextErrors) as FieldName[]).find((field) => nextErrors[field])
    if (firstInvalid) {
      document.getElementById(`quote-${firstInvalid}`)?.focus()
      return
    }
    setPending(true)
    const outcome = await submitQuote(request)
    setPending(false)
    setResult({ outcome, sent: request })
  }

  function reset() {
    setResult(null)
    setRequest(emptyRequest)
    setErrors({})
  }

  if (result && result.outcome.kind !== "error") {
    const { sent, outcome } = result
    return (
      <div role="status" className="rounded-[2rem] border border-border bg-card p-6 sm:p-8">
        <CheckCircle2 className="size-10 text-brand" aria-hidden="true" />
        <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight">
          Thanks, {sent.name.trim().split(" ")[0]}.
        </h2>
        <p className="text-muted-foreground mt-3 leading-relaxed">
          {outcome.kind === "sent"
            ? `Your request is on its way to our team. We'll call ${sent.phone.trim()} to set up a visit, usually within one business day.`
            : "Your email app should have opened with the request filled in. Hit send and we'll call you back, usually within one business day."}
        </p>
        {outcome.kind === "mailto" && (
          <p className="text-muted-foreground mt-2 text-sm">
            Nothing opened?{" "}
            <a className="text-brand underline underline-offset-4" href={buildMailto(sent)}>
              Click here to open the email
            </a>{" "}
            or call{" "}
            <a className="text-brand underline underline-offset-4" href={business.phoneHref}>
              {business.phoneDisplay}
            </a>
            .
          </p>
        )}
        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-2xl bg-muted p-4">
            <dt className="text-muted-foreground">Property</dt>
            <dd className="mt-1 font-medium capitalize">{sent.propertyType}</dd>
          </div>
          <div className="rounded-2xl bg-muted p-4">
            <dt className="text-muted-foreground">Services</dt>
            <dd className="mt-1 font-medium">{serviceTitles(sent.services)}</dd>
          </div>
        </dl>
        <Button type="button" variant="outline" className="mt-6 h-11 rounded-full px-5" onClick={reset}>
          Send another request
        </Button>
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="rounded-[2rem] border border-border bg-card p-6 shadow-[0_30px_80px_-50px_oklch(0.26_0.07_258/0.5)] sm:p-8"
    >
      {result?.outcome.kind === "error" && (
        <p role="alert" className="mb-6 rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {result.outcome.message}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="quote-name">Full name</Label>
          <Input
            id="quote-name"
            name="name"
            autoComplete="name"
            value={request.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "quote-name-error" : undefined}
            className="h-11 rounded-xl px-3"
            onChange={(event) => update("name", event.target.value)}
          />
          {errors.name && (
            <p id="quote-name-error" className="text-destructive text-sm">{errors.name}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="quote-phone">Phone</Label>
          <Input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={request.phone}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "quote-phone-error" : undefined}
            className="h-11 rounded-xl px-3"
            onChange={(event) => update("phone", event.target.value)}
          />
          {errors.phone && (
            <p id="quote-phone-error" className="text-destructive text-sm">{errors.phone}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="quote-email">Email</Label>
          <Input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            value={request.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "quote-email-error" : undefined}
            className="h-11 rounded-xl px-3"
            onChange={(event) => update("email", event.target.value)}
          />
          {errors.email && (
            <p id="quote-email-error" className="text-destructive text-sm">{errors.email}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="quote-location">City or address</Label>
          <Input
            id="quote-location"
            name="location"
            autoComplete="address-level2"
            placeholder="San Mateo, CA"
            value={request.location}
            className="h-11 rounded-xl px-3"
            onChange={(event) => update("location", event.target.value)}
          />
        </div>

        <fieldset
          id="quote-propertyType"
          tabIndex={-1}
          className="space-y-2 sm:col-span-2"
          aria-describedby={errors.propertyType ? "quote-propertyType-error" : undefined}
        >
          <legend className="text-sm font-medium">Property type</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {propertyTypes.map((type) => {
              const selected = request.propertyType === type.id
              return (
                <label
                  key={type.id}
                  className={cn(
                    "cursor-pointer rounded-2xl border px-4 py-3 text-center text-sm font-medium transition-colors",
                    selected
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border bg-background hover:bg-muted",
                  )}
                >
                  <input
                    type="radio"
                    name="propertyType"
                    value={type.id}
                    checked={selected}
                    className="sr-only"
                    onChange={() => update("propertyType", type.id)}
                  />
                  {type.label}
                </label>
              )
            })}
          </div>
          {errors.propertyType && (
            <p id="quote-propertyType-error" className="text-destructive text-sm">
              {errors.propertyType}
            </p>
          )}
        </fieldset>

        <fieldset
          id="quote-services"
          tabIndex={-1}
          className="space-y-2 sm:col-span-2"
          aria-describedby={errors.services ? "quote-services-error" : undefined}
        >
          <legend className="text-sm font-medium">What do you need? Pick all that apply.</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {services.map((service) => {
              const selected = request.services.includes(service.id)
              return (
                <label
                  key={service.id}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    selected
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border bg-background hover:bg-muted",
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    value={service.id}
                    checked={selected}
                    className="sr-only"
                    onChange={() => toggleService(service.id)}
                  />
                  {service.title}
                </label>
              )
            })}
          </div>
          {errors.services && (
            <p id="quote-services-error" className="text-destructive text-sm">{errors.services}</p>
          )}
        </fieldset>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="quote-message">Tell us about the job</Label>
          <Textarea
            id="quote-message"
            name="message"
            value={request.message}
            placeholder="Square footage, number of units, rooms, surfaces, timing. Anything that helps us price it."
            className="min-h-32 rounded-xl px-3 py-3"
            onChange={(event) => update("message", event.target.value)}
          />
        </div>

        {/* Honeypot: hidden from people, tempting to bots. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="quote-company">Company</label>
          <input
            id="quote-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={request.company}
            onChange={(event) => update("company", event.target.value)}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={pending} className="h-12 rounded-full px-6 text-base font-semibold">
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {pending ? "Sending…" : "Send quote request"}
        </Button>
        <p className="text-muted-foreground text-xs leading-relaxed">
          We only use this to reply about your project.
        </p>
      </div>
    </form>
  )
}
