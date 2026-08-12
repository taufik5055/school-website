import { cn } from "@/lib/utils"

interface BadgeProps {
  children: React.ReactNode
  variant?: "default" | "new" | "urgent" | "status"
  className?: string
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wide", variant === "new" && "bg-gold-500 text-navy-800", variant === "urgent" && "bg-red-100 text-red-700", variant === "status" && "bg-navy-100 text-navy-600", variant === "default" && "bg-navy-50 text-navy-500", className)}>
      {children}
    </span>
  )
}