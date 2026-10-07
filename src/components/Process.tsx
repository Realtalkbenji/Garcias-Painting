import { steps } from "@/content"

export function Process() {
  return (
    <section id="process" className="border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="text-muted-foreground text-xs font-medium tracking-[0.18em] uppercase">
          How a visit works
        </p>
        <h2 className="font-heading mt-3 max-w-xl text-4xl tracking-tight text-balance sm:text-5xl">
          From the first call to the walkthrough.
        </h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <p className="font-heading text-3xl text-[oklch(0.66_0.15_42)]">
                0{index + 1}
              </p>
              <h3 className="font-heading mt-3 text-xl">{step.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
