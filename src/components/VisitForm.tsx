import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { business, serviceChoices, type ServiceId } from "@/content"
import { cn } from "cn"

type FieldName = "name" | "phone" | "email" | "service"

type VisitRequest = {
  name: string
  phone: string
  email: string
  service: ServiceId | ""
  notes: string
}

type FieldErrors = Partial<Record<FieldName, string>>

const emptyRequest: VisitRequest = {
  name: "",
  phone: "",
  email: "",
  service: "",
  notes: "",
}

function validate(request: VisitRequest): FieldErrors {
  const errors: FieldErrors = {}
  if (request.name.trim().length < 2) {
    errors.name = "Add the name we should ask for."
  }
  const digits = request.phone.replace(/\D/g, "")
  if (digits.length === 0) {
    errors.phone = "Add a phone number we can call."
  } else if (digits.length < 7) {
    errors.phone = "That phone number looks short."
  }
  if (request.email.trim() !== "" && !request.email.includes("@")) {
    errors.email = "That email is missing an @ sign."
  }
  if (request.service === "") {
    errors.service = "Choose painting, janitorial, or both."
  }
  return errors
}

function serviceLabel(service: ServiceId) {
  return serviceChoices.find((choice) => choice.id === service)?.label ?? service
}

function requestPhrase(service: ServiceId) {
  if (service === "both") return "painting and janitorial"
  return service
}

export function VisitForm() {
  const [request, setRequest] = useState<VisitRequest>(emptyRequest)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitted, setSubmitted] = useState<VisitRequest | null>(null)

  function update<K extends keyof VisitRequest>(key: K, value: VisitRequest[K]) {
    setRequest((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(request)
    setErrors(nextErrors)
    const firstInvalid = (Object.keys(nextErrors) as FieldName[]).find(
      (field) => nextErrors[field],
    )
    if (firstInvalid) {
      document.getElementById(`visit-${firstInvalid}`)?.focus()
      return
    }
    setSubmitted(request)
  }

  return (
    <section id="request" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="text-muted-foreground text-xs font-medium tracking-[0.18em] uppercase">
            Request a visit
          </p>
          <h2 className="font-heading mt-3 text-4xl tracking-tight text-balance sm:text-5xl">
            Tell us what the space needs.
          </h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Share a name, a phone number, and whether you need paint, a clean,
            or both. The crew is available {business.hours}.
          </p>
          <p className="mt-6 text-sm">
            <a className="underline underline-offset-4" href={business.phoneHref}>
              {business.phoneDisplay}
            </a>
            <span className="text-muted-foreground"> · </span>
            <a className="underline underline-offset-4" href={`mailto:${business.email}`}>
              {business.email}
            </a>
          </p>
        </div>

        {submitted && submitted.service !== "" ? (
          <div
            role="status"
            className="rounded-3xl border border-border bg-card p-6 sm:p-8"
          >
            <p className="font-heading text-3xl tracking-tight">
              Thanks, {submitted.name.trim()}.
            </p>
            <p className="text-muted-foreground mt-3 leading-relaxed">
              Your {requestPhrase(submitted.service)} request is held on this
              page so you can see the form work. Nothing is emailed or texted
              yet.
            </p>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-border pb-3">
                <dt className="text-muted-foreground">Phone</dt>
                <dd>{submitted.phone}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-border pb-3">
                <dt className="text-muted-foreground">Email</dt>
                <dd>{submitted.email.trim() || "Not added"}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-border pb-3">
                <dt className="text-muted-foreground">Work</dt>
                <dd>{serviceLabel(submitted.service)}</dd>
              </div>
              {submitted.notes.trim() !== "" && (
                <div>
                  <dt className="text-muted-foreground">Notes</dt>
                  <dd className="mt-1 leading-relaxed">{submitted.notes}</dd>
                </div>
              )}
            </dl>
            <Button
              type="button"
              variant="outline"
              className="mt-6 h-11 px-4"
              onClick={() => {
                setSubmitted(null)
                setRequest(emptyRequest)
                setErrors({})
              }}
            >
              Start another request
            </Button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={onSubmit}
            className="rounded-3xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="visit-name">Name</Label>
                <Input
                  id="visit-name"
                  name="name"
                  autoComplete="name"
                  value={request.name}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "visit-name-error" : undefined}
                  className="h-11 px-3"
                  onChange={(event) => update("name", event.target.value)}
                />
                {errors.name && (
                  <p id="visit-name-error" className="text-destructive text-sm">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="visit-phone">Phone</Label>
                <Input
                  id="visit-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={request.phone}
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? "visit-phone-error" : undefined}
                  className="h-11 px-3"
                  onChange={(event) => update("phone", event.target.value)}
                />
                {errors.phone && (
                  <p id="visit-phone-error" className="text-destructive text-sm">
                    {errors.phone}
                  </p>
                )}
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="visit-email">Email, if you have one</Label>
                <Input
                  id="visit-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={request.email}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "visit-email-error" : undefined}
                  className="h-11 px-3"
                  onChange={(event) => update("email", event.target.value)}
                />
                {errors.email && (
                  <p id="visit-email-error" className="text-destructive text-sm">
                    {errors.email}
                  </p>
                )}
              </div>
              <fieldset
                id="visit-service"
                tabIndex={-1}
                className="space-y-2 sm:col-span-2"
                aria-describedby={errors.service ? "visit-service-error" : undefined}
              >
                <legend className="text-sm font-medium">What do you need?</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {serviceChoices.map((choice) => {
                    const selected = request.service === choice.id
                    return (
                      <label
                        key={choice.id}
                        className={cn(
                          "cursor-pointer rounded-full border px-4 py-2 text-sm",
                          selected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background hover:bg-muted",
                        )}
                      >
                        <input
                          type="radio"
                          name="service"
                          value={choice.id}
                          checked={selected}
                          className="sr-only"
                          onChange={() => update("service", choice.id)}
                        />
                        {choice.label}
                      </label>
                    )
                  })}
                </div>
                {errors.service && (
                  <p id="visit-service-error" className="text-destructive text-sm">
                    {errors.service}
                  </p>
                )}
              </fieldset>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="visit-notes">Notes</Label>
                <Textarea
                  id="visit-notes"
                  name="notes"
                  value={request.notes}
                  placeholder="Rooms, square footage, or the kind of clean you want."
                  className="min-h-32 px-3 py-3"
                  onChange={(event) => update("notes", event.target.value)}
                />
              </div>
            </div>
            <Button type="submit" className="mt-6 h-11 px-5">
              Send the request
            </Button>
          </form>
        )}
      </div>
    </section>
  )
}
