import type { ReactNode } from "react"

type PageIntroProps = {
  kicker: string
  title: string
  body?: ReactNode
  children?: ReactNode
}

/**
 * Compact brand panel used at the top of inner pages. Shares the rounded
 * field and organic overlay of the home hero without the photo clip.
 */
export function PageIntro({ kicker, title, body, children }: PageIntroProps) {
  return (
    <section className="container-site pt-2 sm:pt-3">
      <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-brand px-6 py-12 text-brand-foreground sm:rounded-[2.75rem] sm:px-10 sm:py-16 lg:px-14">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 300"
          preserveAspectRatio="xMaxYMid slice"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-2/3"
        >
          <path
            d="M 210 -30 C 120 40 110 150 210 190 C 290 226 270 310 390 320 L 440 320 L 440 -30 Z"
            fill="oklch(0.40 0.09 258)"
          />
          <path
            d="M 290 -30 C 230 40 240 130 320 160 C 380 184 390 250 440 260 L 440 -30 Z"
            fill="oklch(0.46 0.10 258)"
            opacity="0.7"
          />
        </svg>
        <div className="max-w-2xl">
          <p className="kicker text-gold">{kicker}</p>
          <h1 className="font-heading mt-4 text-4xl font-bold text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {body && (
            <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-foreground/80 sm:text-lg">
              {body}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  )
}
