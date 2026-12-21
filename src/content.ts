// Every page reads its words and contact details from this file.
// Edit the values here; the components only lay them out.

export const business = {
  name: "Garcia's Painting & Janitorial Services",
  shortName: "Garcia's",
  tagline: "Painting & Janitorial",
  email: "Office@garciaspaintingandjanitorial.com",
  phoneDisplay: "(408) 661-2175",
  phoneHref: "tel:+14086612175",
  hours: "Monday to Friday, 8:00 AM to 5:00 PM",
  hoursShort: "Mon–Fri, 8am–5pm",
  serviceArea: "San Francisco, the Peninsula, and the greater Bay Area",
  yearsInBusiness: 20,
  logo: { src: "/images/logo.png", alt: "Garcia's Painting & Janitorial Services" },
}

export const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
] as const

export const headerNav = [
  ...nav,
  { to: "/portal", label: "Portal" },
] as const

export const cta = {
  primary: { to: "/quote", label: "Get a Quote" },
  secondary: { to: "/contact", label: "Contact Us" },
}

export const portalProperties = [
  { name: "Miramar", timelineUrl: "https://app.companycam.com/timeline/62ir2KydaGJYcgVv" },
  { name: "Beach Park", timelineUrl: "https://app.companycam.com/timeline/oVCFAnTAy72mdtjm" },
  { name: "Metropolitan", timelineUrl: "https://app.companycam.com/timeline/CEghPHHLNnPezGYc" },
  { name: "The Tillery", timelineUrl: "https://app.companycam.com/timeline/TbnCsyXLjekqNNHe" },
  { name: "The Hadley", timelineUrl: "https://app.companycam.com/timeline/ZXEboGmvG72Vi2cm" },
  { name: "The Benton", timelineUrl: "https://app.companycam.com/timeline/MXMaKo1ajrxBwXiP" },
  { name: "Hearth", timelineUrl: "https://app.companycam.com/timeline/uD1ixiiC4xGjN7Zy" },
  { name: "Gateway Crossing", timelineUrl: "https://app.companycam.com/timeline/bSjnqGAqtvHWcXN9" },
  { name: "Cobalt", timelineUrl: "https://app.companycam.com/timeline/ESJzkELFZ8dGmuMb" },
  { name: "Sonter", timelineUrl: "https://app.companycam.com/timeline/b6YqwsSZCCzMScaC" },
  { name: "Spruce", timelineUrl: "https://app.companycam.com/timeline/cgGe1UTaW1C4sPRg" },
  { name: "The Dean", timelineUrl: "https://app.companycam.com/timeline/7n9KxsT5ByTTaJyH" },
  { name: "Holloway", timelineUrl: "https://app.companycam.com/timeline/VEhQPpeES4GuRDoN" },
  { name: "Iron Works", timelineUrl: "https://app.companycam.com/timeline/7sL1tvGoG2M3h7p9" },
  { name: "550 Moreland", timelineUrl: "https://app.companycam.com/timeline/HRCtffCfukSuWtko" },
  { name: "Madrone", timelineUrl: "https://app.companycam.com/timeline/6uLuNyjnoyxUkXLp" },
] as const

export type ServiceId =
  | "power-washing"
  | "reglazing"
  | "painting"
  | "cleaning"
  | "carpet-cleaning"

export type Service = {
  id: ServiceId
  title: string
  short: string
  summary: string
  icon: "spray" | "bath" | "brush" | "sparkles" | "layers"
  image?: { src: string; alt: string }
  commercial: string[]
  residential: string[]
}

export const services: Service[] = [
  {
    id: "power-washing",
    title: "Power Washing",
    short: "Concrete, siding, decks, and building exteriors.",
    summary:
      "High-pressure and soft-wash cleaning that lifts years of grime, algae, and oil off hard surfaces without damaging paint or masonry.",
    icon: "spray",
    image: {
      src: "/images/power-washing.jpg",
      alt: "A Garcia's technician power washing a concrete walkway outside an apartment building",
    },
    commercial: [
      "Parking lots, garages, and loading docks",
      "Storefronts, awnings, and entryways",
      "Building facades and common-area walkways",
      "Dumpster pads and grease-stained surfaces",
      "Scheduled quarterly or seasonal visits",
    ],
    residential: [
      "Driveways, sidewalks, and patios",
      "Siding, stucco, and brick",
      "Decks, fences, and pool surrounds",
      "Prep washing before exterior paint",
    ],
  },
  {
    id: "reglazing",
    title: "Reglazing",
    short: "Tubs, tile, sinks, and countertops made new.",
    summary:
      "Refinishing worn bathtubs, tile, and countertops with a smooth, durable new surface. A fraction of the cost and downtime of replacement.",
    icon: "bath",
    image: {
      src: "/images/reglazing.jpg",
      alt: "A Garcia's technician spraying a fresh glaze finish onto a bathtub in a masked-off bathroom",
    },
    commercial: [
      "Apartment and hotel unit turnovers",
      "Multi-unit tub and tile programs",
      "Chip and crack repair between tenants",
      "Fast cure times to keep units rentable",
    ],
    residential: [
      "Bathtubs and shower pans",
      "Wall and floor tile",
      "Sinks and vanities",
      "Kitchen and bath countertops",
    ],
  },
  {
    id: "painting",
    title: "Painting",
    short: "Interior and exterior, with the prep that makes it last.",
    summary:
      "Clean lines, premium coatings, and careful protection of floors and furniture. We prep properly so the finish holds up for years.",
    icon: "brush",
    image: {
      src: "/images/painting-hallway.jpg",
      alt: "A Garcia's painter rolling fresh paint onto an apartment hallway wall with drop cloths down",
    },
    commercial: [
      "Office, retail, and common-area repaints",
      "Apartment unit turnovers",
      "Exterior building and trim coatings",
      "After-hours and weekend scheduling",
      "Color consultation for brand consistency",
    ],
    residential: [
      "Walls, ceilings, trim, and doors",
      "Cabinets and built-ins",
      "Exterior siding, stucco, and fences",
      "Patching, sanding, and priming included",
    ],
  },
  {
    id: "cleaning",
    title: "Cleaning",
    short: "Janitorial routes and deep cleans, on your schedule.",
    summary:
      "Recurring janitorial service for commercial spaces and detailed deep cleans for homes, including move-in, move-out, and post-construction.",
    icon: "sparkles",
    image: {
      src: "/images/cleaning.jpg",
      alt: "A Garcia's technician wiping down a kitchen counter in a high-rise apartment",
    },
    commercial: [
      "Nightly, weekly, or custom janitorial routes",
      "Restrooms, break rooms, and lobbies",
      "Floor care: sweeping, mopping, and buffing",
      "Post-construction and turnover cleaning",
      "Supply restocking available",
    ],
    residential: [
      "Deep cleans and seasonal resets",
      "Move-in and move-out cleaning",
      "Kitchens, bathrooms, floors, and glass",
      "Post-paint cleanup the day the job wraps",
    ],
  },
  {
    id: "carpet-cleaning",
    title: "Carpet Cleaning",
    short: "Hot-water extraction for carpet and upholstery.",
    summary:
      "Truck-mounted hot-water extraction that pulls out embedded dirt, stains, and allergens. Carpets dry fast and look like they were just installed.",
    icon: "layers",
    image: {
      src: "/images/carpet-cleaning.jpg",
      alt: "A Garcia's work van with carpet-cleaning equipment parked at a Bay Area apartment building",
    },
    commercial: [
      "Office suites and conference rooms",
      "Hallways and high-traffic corridors",
      "Apartment turnover carpet programs",
      "Spot and odor treatment",
    ],
    residential: [
      "Whole-home and single-room cleaning",
      "Area rugs and stairs",
      "Sofas, chairs, and upholstery",
      "Pet stain and odor removal",
    ],
  },
]

export const stats = [
  { value: `${business.yearsInBusiness}+`, label: "Years in the Bay Area" },
  { value: "5", label: "Services under one roof" },
  { value: "2", label: "Markets: commercial & residential" },
]

export const about = {
  kicker: "About Us",
  title: "Trusted by Bay Area property owners for over twenty years.",
  body: [
    "For more than 20 years, Garcia's has kept Bay Area homes, apartment communities, and commercial properties clean, well-maintained, and looking their best.",
    "Property managers and large commercial companies rely on us for recurring work because we show up on schedule, protect the site, and finish clean. Homeowners get the same crew and the same standard.",
  ],
  points: [
    "20+ years serving the Bay Area",
    "Trusted by large commercial companies",
    "Residential and commercial, same crew",
  ],
}

export const audiences = [
  {
    id: "commercial",
    title: "Commercial",
    body: "Offices, retail, multi-unit buildings, HOAs, and property management portfolios. Recurring schedules, after-hours work, and one point of contact.",
    bullets: [
      "Recurring janitorial and maintenance routes",
      "Unit turnovers: paint, reglaze, clean, carpet",
      "After-hours and weekend availability",
    ],
  },
  {
    id: "residential",
    title: "Residential",
    body: "Single-family homes, condos, and rentals. Clear pricing, a crew that respects your space, and a walkthrough before we leave.",
    bullets: [
      "Interior and exterior painting",
      "Tub, tile, and countertop reglazing",
      "Deep cleans, carpets, and power washing",
    ],
  },
] as const

export const steps = [
  {
    title: "Tell us about the property",
    body: "Send a quote request or call. A few lines on the space and the work you need is enough to start.",
  },
  {
    title: "We walk it and price it",
    body: "We visit, look at the surfaces, and send a written quote. No surprises on the day of the job.",
  },
  {
    title: "The work gets done on schedule",
    body: "Floors, furniture, and fixtures are protected before we start. Commercial jobs can run after hours.",
  },
  {
    title: "You look it over before we leave",
    body: "We walk the finished work with you. Touch-ups happen before the crew packs up.",
  },
]

export const propertyTypes = [
  { id: "commercial", label: "Commercial" },
  { id: "residential", label: "Residential" },
] as const

export type PropertyType = (typeof propertyTypes)[number]["id"]
