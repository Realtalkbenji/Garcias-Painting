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

export type ContactRequest = {
  name: string
  phone: string
  email: string
  message: string
  company: string
}

export type SubmitResult =
  | { kind: "sent" }
  | { kind: "error"; message: string }

/**
 * Optional Formspree (or similar) endpoint. When unset, forms post through
 * FormSubmit to the business email so visitors never open their mail app.
 */
export const formEndpoint: string | undefined = import.meta.env.VITE_FORM_ENDPOINT

function deliveryUrl() {
  return formEndpoint ?? `https://formsubmit.co/ajax/${business.email}`
}

export function serviceTitles(ids: ServiceId[]) {
  return ids
    .map((id) => services.find((service) => service.id === id)?.title ?? id)
    .join(", ")
}

async function postForm(payload: Record<string, string>): Promise<SubmitResult> {
  try {
    const response = await fetch(deliveryUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...payload,
        _captcha: "false",
        _template: "table",
      }),
    })
    if (!response.ok) {
      return {
        kind: "error",
        message: `The form service answered ${response.status}. Please call ${business.phoneDisplay}.`,
      }
    }
    return { kind: "sent" }
  } catch {
    return {
      kind: "error",
      message: `We couldn't send that just now. Please call ${business.phoneDisplay}.`,
    }
  }
}

export async function submitQuote(request: QuoteRequest): Promise<SubmitResult> {
  if (request.company.trim() !== "") {
    return { kind: "sent" }
  }

  return postForm({
    name: request.name.trim(),
    phone: request.phone.trim(),
    email: request.email.trim(),
    propertyType: request.propertyType || "Not specified",
    services: serviceTitles(request.services) || "Not specified",
    location: request.location.trim() || "Not provided",
    message: request.message.trim() || "(none)",
    _subject: `Quote request from ${request.name.trim()}`,
    _replyto: request.email.trim(),
  })
}

export async function submitContact(request: ContactRequest): Promise<SubmitResult> {
  if (request.company.trim() !== "") {
    return { kind: "sent" }
  }

  return postForm({
    name: request.name.trim(),
    phone: request.phone.trim(),
    email: request.email.trim() || "Not provided",
    message: request.message.trim(),
    _subject: `Website message from ${request.name.trim()}`,
    _replyto: request.email.trim(),
  })
}
