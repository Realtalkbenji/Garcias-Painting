import { CheckCircle2, Loader2 } from "lucide-react"
import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { business } from "@/content"
import { submitContact, type ContactRequest, type SubmitResult } from "@/lib/submit-quote"

type FieldName = "name" | "phone" | "message"
type FieldErrors = Partial<Record<FieldName, string>>

const emptyRequest: ContactRequest = {
  name: "",
  phone: "",
  email: "",
  message: "",
  company: "",
}

function validate(request: ContactRequest): FieldErrors {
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
  if (request.message.trim().length < 8) {
    errors.message = "Tell us a little about how we can help."
  }
  return errors
}

export function ContactForm() {
  const [request, setRequest] = useState<ContactRequest>(emptyRequest)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState<{ outcome: SubmitResult; sent: ContactRequest } | null>(null)

  function update<K extends keyof ContactRequest>(key: K, value: ContactRequest[K]) {
    setRequest((current) => ({ ...current, [key]: value }))
    if (key in errors) {
      setErrors((current) => ({ ...current, [key]: undefined }))
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(request)
    setErrors(nextErrors)
    const firstInvalid = (Object.keys(nextErrors) as FieldName[]).find((field) => nextErrors[field])
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    setPending(true)
    const outcome = await submitContact(request)
    setPending(false)
    setResult({ outcome, sent: request })
  }

  if (result && result.outcome.kind !== "error") {
    return (
      <div role="status" className="rounded-[2rem] border border-border bg-card p-6 sm:p-8">
        <CheckCircle2 className="size-10 text-brand" aria-hidden="true" />
        <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight">
          Thanks, {result.sent.name.trim().split(" ")[0]}.
        </h2>
        <p className="text-muted-foreground mt-3 leading-relaxed">
          Your message is on its way. We'll get back to you, usually within one business day.
          For something urgent, call{" "}
          <a className="text-brand underline underline-offset-4" href={business.phoneHref}>
            {business.phoneDisplay}
          </a>
          .
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6 h-11 rounded-full px-5"
          onClick={() => {
            setResult(null)
            setRequest(emptyRequest)
            setErrors({})
          }}
        >
          Send another message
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
          <Label htmlFor="contact-name">Full name</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={request.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="h-11 rounded-xl px-3"
            onChange={(event) => update("name", event.target.value)}
          />
          {errors.name && (
            <p id="contact-name-error" className="text-destructive text-sm">{errors.name}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-phone">Phone</Label>
          <Input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={request.phone}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            className="h-11 rounded-xl px-3"
            onChange={(event) => update("phone", event.target.value)}
          />
          {errors.phone && (
            <p id="contact-phone-error" className="text-destructive text-sm">{errors.phone}</p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="contact-email">Email (optional)</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={request.email}
            className="h-11 rounded-xl px-3"
            onChange={(event) => update("email", event.target.value)}
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="contact-message">How can we help?</Label>
          <Textarea
            id="contact-message"
            name="message"
            value={request.message}
            placeholder="A few lines is enough. We'll call you back."
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className="min-h-32 rounded-xl px-3 py-3"
            onChange={(event) => update("message", event.target.value)}
          />
          {errors.message && (
            <p id="contact-message-error" className="text-destructive text-sm">{errors.message}</p>
          )}
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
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
          {pending ? "Sending…" : "Send message"}
        </Button>
        <p className="text-muted-foreground text-xs leading-relaxed">
          This goes to our inbox. Your email app will not open.
        </p>
      </div>
    </form>
  )
}
