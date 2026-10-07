import { business } from "@/content"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[oklch(0.28_0.04_165)] text-[oklch(0.94_0.015_90)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <p className="font-heading text-2xl">{business.name}</p>
          <p className="mt-2 text-sm text-[oklch(0.82_0.03_165)]">{business.hours}</p>
        </div>
        <div className="flex flex-col gap-1 text-sm sm:items-end">
          <a className="underline-offset-4 hover:underline" href={business.phoneHref}>
            {business.phoneDisplay}
          </a>
          <a
            className="underline-offset-4 hover:underline"
            href={`mailto:${business.email}`}
          >
            {business.email}
          </a>
        </div>
      </div>
    </footer>
  )
}
