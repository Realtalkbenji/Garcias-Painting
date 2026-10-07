import { ArrowUpRight, Award, Building2, Home, Phone } from "lucide-react"
import { useId } from "react"
import { Link } from "react-router-dom"
import { buttonVariants } from "@/components/ui/button"
import { business, cta, stats } from "@/content"
import { cn } from "cn"

/**
 * Bespoke hero overlay.
 *
 * The photo sits in a single organic lobe that bleeds off the right and
 * top of the indigo panel — the same language as the Cleanx reference.
 * The path is drawn in a 720 × 640 box so the curve can run past the
 * rounded panel corners without leaving a hard rectangular crop.
 */
const BLOB_PATH =
  "M 292 -80 " +
  "C 148 -8 88 168 168 292 " +
  "C 228 386 248 468 360 540 " +
  "C 456 600 560 660 760 660 " +
  "L 760 -80 Z"

type HeroBannerProps = {
  image: { src: string; alt: string; focus?: "center" | "right" }
  kicker: string
  title: string
  body: string
}

export function HeroBanner({ image, kicker, title, body }: HeroBannerProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const clipId = `hero-${rawId}-clip`

  return (
    <section aria-labelledby="hero-title" className="container-site pt-2 sm:pt-3">
      <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-brand text-brand-foreground sm:rounded-[2.75rem]">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div className="relative z-10 flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <p className="kicker text-white/80">{kicker}</p>
            <h1
              id="hero-title"
              className="font-heading mt-5 max-w-[13ch] text-5xl leading-[0.96] font-bold text-balance sm:text-6xl lg:text-[4.6rem]"
            >
              {title}
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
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
                  "h-12 rounded-full px-5 text-base text-white hover:bg-white/10 hover:text-white",
                )}
              >
                <Phone className="size-4" aria-hidden="true" />
                Call {business.phoneDisplay}
              </a>
            </div>

            <ul className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <li className="inline-flex items-center gap-2.5 text-sm text-white/90">
                <Award className="size-5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-semibold">{stats[0].value}</span> {stats[0].label}
                </span>
              </li>
              <li className="inline-flex items-center gap-2.5 text-sm text-white/90">
                <Building2 className="size-5 shrink-0" aria-hidden="true" />
                Commercial crews
              </li>
              <li className="inline-flex items-center gap-2.5 text-sm text-white/90">
                <Home className="size-5 shrink-0" aria-hidden="true" />
                Residential crews
              </li>
            </ul>
          </div>

          <div className="relative min-h-[22rem] sm:min-h-[26rem] lg:min-h-[38rem]">
            <svg
              viewBox="0 0 720 640"
              preserveAspectRatio="xMidYMid slice"
              className="hero-float absolute inset-0 h-full w-full"
              role="img"
              aria-label={image.alt}
            >
              <defs>
                <clipPath id={clipId}>
                  <path d={BLOB_PATH} />
                </clipPath>
              </defs>
              <image
                href={image.src}
                x="80"
                y="-80"
                width="720"
                height="800"
                preserveAspectRatio={image.focus === "right" ? "xMaxYMid slice" : "xMidYMid slice"}
                clipPath={`url(#${clipId})`}
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
