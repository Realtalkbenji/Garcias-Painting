import { ArrowUpRight, Award, Building2, Home, Phone } from "lucide-react"
import { useId } from "react"
import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { business, cta, stats } from "@/content"
import { cn } from "cn"

/**
 * Lobed photo overlay on the Cleanx hero.
 *
 * The path is drawn in a 640 × 600 box. Right and top edges run off the
 * box so the photo bleeds to the panel. The left edge is a set of rounded
 * lobes, stroked underneath for the outline band.
 */
const BLOB_PATH =
  "M 330 -40 " +
  "C 200 10 140 150 236 232 " +
  "C 300 286 304 312 238 344 " +
  "C 112 404 150 528 300 562 " +
  "C 384 582 436 650 540 650 " +
  "L 720 650 L 720 -40 Z"

const ACCENT_PATH =
  "M 162 406 C 140 424 146 462 174 470 C 204 478 226 448 216 424 C 208 404 182 390 162 406 Z"

type HeroBannerProps = {
  image: { src: string; alt: string; focus?: "center" | "right" }
  kicker: string
  title: string
  body: string
}

export function HeroBanner({ image, kicker, title, body }: HeroBannerProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const clipId = `hero-${rawId}-clip`
  const fadeId = `hero-${rawId}-fade`

  return (
    <section aria-labelledby="hero-title" className="container-site pt-2 sm:pt-3">
      <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-brand text-brand-foreground sm:rounded-[2.75rem]">
        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative z-10 flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <p className="kicker text-gold">{kicker}</p>
            <h1
              id="hero-title"
              className="font-heading mt-5 max-w-[13ch] text-5xl leading-[1.15] font-bold text-balance sm:text-6xl sm:leading-[1.12] lg:text-[4.6rem] lg:leading-[1.1]"
            >
              {title}
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-foreground/80 sm:text-lg">
              {body}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to={cta.primary.to}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-full bg-white px-6 text-base font-semibold text-brand hover:bg-brand-soft",
                )}
              >
                {cta.primary.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={business.phoneHref}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "lg" }),
                  "h-12 rounded-full px-5 text-base text-brand-foreground hover:bg-white/10 hover:text-brand-foreground",
                )}
              >
                <Phone className="size-4" aria-hidden="true" />
                Call {business.phoneDisplay}
              </a>
            </div>

            <ul className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <li className="inline-flex items-center gap-2.5 text-sm text-brand-foreground/90">
                <Award className="size-5 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  <span className="font-semibold">{stats[0].value}</span> {stats[0].label}
                </span>
              </li>
              <li className="inline-flex items-center gap-2.5 text-sm text-brand-foreground/90">
                <Building2 className="size-5 shrink-0 text-gold" aria-hidden="true" />
                Commercial crews
              </li>
              <li className="inline-flex items-center gap-2.5 text-sm text-brand-foreground/90">
                <Home className="size-5 shrink-0 text-gold" aria-hidden="true" />
                Residential crews
              </li>
            </ul>
          </div>

          <div className="relative -mx-6 -mb-10 sm:-mx-10 lg:-my-20 lg:-mr-14 lg:ml-0">
            <svg
              viewBox="0 0 640 600"
              preserveAspectRatio="xMidYMid slice"
              className="hero-float block h-full min-h-[22rem] w-full sm:min-h-[26rem] lg:min-h-[38rem]"
              role="img"
              aria-label={image.alt}
            >
              <defs>
                <clipPath id={clipId}>
                  <path d={BLOB_PATH} />
                </clipPath>
                <linearGradient id={fadeId} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="oklch(0.34 0.085 258)" stopOpacity="0.45" />
                  <stop offset="0.35" stopColor="oklch(0.34 0.085 258)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d={BLOB_PATH}
                fill="none"
                stroke="oklch(0.95 0.015 258 / 0.28)"
                strokeWidth="34"
                strokeLinejoin="round"
              />
              <image
                href={image.src}
                x="45"
                y="-40"
                width="640"
                height="690"
                preserveAspectRatio={image.focus === "right" ? "xMaxYMid slice" : "xMidYMid slice"}
                clipPath={`url(#${clipId})`}
              />
              <path
                d={BLOB_PATH}
                fill={`url(#${fadeId})`}
                clipPath={`url(#${clipId})`}
              />
              <path d={ACCENT_PATH} fill="oklch(0.80 0.12 85)" opacity="0.95" />
              <g fill="oklch(0.95 0.015 258)" opacity="0.5">
                <circle cx="180" cy="110" r="4" />
                <circle cx="206" cy="92" r="3" />
                <circle cx="160" cy="134" r="3" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
