import { janitorial, painting } from "@/content"

const offerings = [painting, janitorial]

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-muted-foreground text-xs font-medium tracking-[0.18em] uppercase">
          Services
        </p>
        <h2 className="font-heading mt-3 text-4xl tracking-tight text-balance sm:text-5xl">
          Two crews, one address.
        </h2>
        <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
          A paint job can end with a first clean, so the room is ready the day
          the brushes are packed.
        </p>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {offerings.map((offering) => (
          <article
            key={offering.id}
            id={offering.id}
            className="scroll-mt-28 rounded-3xl border border-border bg-card p-6 sm:p-8"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-[oklch(0.52_0.12_42)] uppercase">
              {offering.kicker}
            </p>
            <h3 className="font-heading mt-2 text-3xl">{offering.title}</h3>
            <p className="text-muted-foreground mt-3 leading-relaxed">
              {offering.summary}
            </p>
            <ul className="mt-6 space-y-3">
              {offering.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-[oklch(0.66_0.15_42)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
