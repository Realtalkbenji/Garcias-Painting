import type { ReactNode } from "react"
import { cn } from "cn"

type SectionHeadingProps = {
  kicker: string
  title: string
  body?: ReactNode
  align?: "left" | "center"
  className?: string
  /** Heading level; sections default to h2. */
  as?: "h1" | "h2"
  id?: string
}

export function SectionHeading({
  kicker,
  title,
  body,
  align = "left",
  className,
  as: Tag = "h2",
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className={cn("kicker text-brand", align === "center" && "justify-center")}>
        {kicker}
      </p>
      <Tag
        id={id}
        className="font-heading mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
      >
        {title}
      </Tag>
      {body && (
        <div className="text-muted-foreground mt-4 text-base leading-relaxed sm:text-lg">
          {body}
        </div>
      )}
    </div>
  )
}
