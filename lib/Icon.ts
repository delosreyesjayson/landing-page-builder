import * as LucideIcons from "lucide-react"
import type { LucideIcon } from "lucide-react"

// helper (place outside component)
export const getIcon = (name: string): LucideIcon => {
  return (
    (LucideIcons as unknown as Record<string, LucideIcon>)[name] ||
    LucideIcons.Circle
  )
}
