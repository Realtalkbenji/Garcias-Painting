// The page reads the business details from this file.
// Replace the phone, email, and sentences with your own.

export const business = {
  name: "Gacias Painting and Janitorial",
  shortName: "Gacias",
  phoneDisplay: "(555) 014-2280",
  phoneHref: "tel:+15550142280",
  email: "hello@gacias.example",
  hours: "Monday to Saturday, 7am to 6pm",
}

export const serviceChoices = [
  { id: "painting", label: "Painting" },
  { id: "janitorial", label: "Janitorial" },
  { id: "both", label: "Both" },
] as const

export type ServiceId = (typeof serviceChoices)[number]["id"]

export const painting = {
  id: "painting",
  kicker: "Color",
  title: "Painting",
  summary:
    "Interior and exterior work, including the prep that makes the finish last.",
  items: [
    "Walls, ceilings, trim, and cabinets",
    "Siding, doors, porches, and fences",
    "Patching, sanding, priming, and floor protection",
    "A color suggestion before the first cut-in",
  ],
}

export const janitorial = {
  id: "janitorial",
  kicker: "Care",
  title: "Janitorial",
  summary:
    "Recurring cleans for homes, storefronts, and small offices.",
  items: [
    "Weekly or biweekly routes",
    "Kitchens, baths, floors, and glass",
    "Move-in, move-out, and post-paint cleans",
    "A first clean the day a paint job wraps",
  ],
}

export const steps = [
  {
    title: "Tell us about the space",
    body: "A few lines on what needs paint, a clean, or both, plus a phone number.",
  },
  {
    title: "We walk it and price it",
    body: "Someone from the crew visits, looks at the surfaces, and sends a written price.",
  },
  {
    title: "The work happens on the agreed day",
    body: "Prep, paint, or the cleaning route. Floors and furniture are protected before we start.",
  },
  {
    title: "You look it over before we leave",
    body: "We walk the room with you. Touch-ups happen before the crew packs the van.",
  },
]
