import { business, type PropertyType, type ServiceId, services } from "@/content"

export type QuoteRequest = {
  name: string
  phone: string
  email: string
  propertyType: PropertyType | ""
  services: ServiceId[]
  location: string
  message: string
  /** Honeypot. Humans never see or fill this. */
  company: string
}

export type SubmitResult =
  | { kind: "sent" }
  | { kind: "mailto" }
  | { kind: "error"; message: string }

/**
 * Where quote requests go.
 *
 * Set VITE_FORM_ENDPOINT to a form backend that accepts a JSON POST and
 * forwards it to the owner's inbox (Formspree, Basin, Getform, or your own
 * function). When it is not set, the form falls back to opening the visitor's
 * email client with the request pre-filled, so submissions still reach the
 * business without any backend.
 */
export const formEndpoint: string | undefined = import.meta.env.VITE_FORM_ENDPOINT

export function serviceTitles(ids: ServiceId[]) {
  return ids
    .map((id) => services.find((service) => service.id === id)?.title ?? id)
    .join(", ")
}

export function buildMailto(request: QuoteRequest) {
  const subject = `Quote request from ${request.name.trim()}`
  const lines = [
    `Name: ${request.name.trim()}`,
    `Phone: ${request.phone.trim()}`,
    `Email: ${request.email.trim() || "Not provided"}`,
    `Property type: ${request.propertyType || "Not specified"}`,
    `Services: ${serviceTitles(request.services) || "Not specified"}`,
    `Location: ${request.location.trim() || "Not provided"}`,
    "",
    "Details:",
    request.message.trim() || "(none)",
  ]
  const params = new URLSearchParams({ subject, body: lines.join("\n") })
  return `mailto:${business.email}?${params.toString().replace(/\+/g, "%20")}`
}

export async function submitQuote(request: QuoteRequest): Promise<SubmitResult> {
  if (request.company.trim() !== "") {
    // Bot filled the honeypot. Pretend it worked so it stops trying.
    return { kind: "sent" }
  }

  if (!formEndpoint) {
    window.location.href = buildMailto(request)
    return { kind: "mailto" }
  }

  try {
    const response = await fetch(formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: request.name.trim(),
        phone: request.phone.trim(),
        email: request.email.trim(),
        propertyType: request.propertyType,
        services: serviceTitles(request.services),
        location: request.location.trim(),
        message: request.message.trim(),
        _subject: `Quote request from ${request.name.trim()}`,
        _replyto: request.email.trim() || undefined,
      }),
    })
    if (!response.ok) {
      return {
        kind: "error",
        message: `The form service answered ${response.status}. Please call ${business.phoneDisplay} or email ${business.email}.`,
      }
    }
    return { kind: "sent" }
  } catch {
    return {
      kind: "error",
      message: `We couldn't reach the form service. Please call ${business.phoneDisplay} or email ${business.email}.`,
    }
  }
}
