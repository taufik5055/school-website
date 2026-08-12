import { type ReactNode } from "react"
import { cn } from "@/lib/utils"

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div className={cn("rounded-2xl bg-white border border-navy-100/60 shadow-sm", hover && "hover-lift", className)}>
      {children}
    </div>
  )
}