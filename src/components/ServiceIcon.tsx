import { Bath, Layers, Paintbrush, Sparkles, SprayCan } from "lucide-react"
import type { Service } from "@/content"
import { cn } from "cn"

const icons = {
  spray: SprayCan,
  bath: Bath,
  brush: Paintbrush,
  sparkles: Sparkles,
  layers: Layers,
} satisfies Record<Service["icon"], typeof Bath>

type ServiceIconProps = {
  icon: Service["icon"]
  className?: string
}

export function ServiceIcon({ icon, className }: ServiceIconProps) {
  const Icon = icons[icon]
  return <Icon className={cn("size-5", className)} aria-hidden="true" />
}
