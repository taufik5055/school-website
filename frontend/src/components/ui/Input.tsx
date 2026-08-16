import { forwardRef, type InputHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, label, error, ...props }, ref) => (
  <div>
    {label && <label className="block text-sm font-medium text-navy-600 mb-1.5">{label}</label>}
    <input ref={ref} className={cn("w-full h-12 px-4 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 focus:border-gold-500 transition placeholder:text-navy-300", error && "border-red-400 focus:ring-red-400/40", className)} {...props} />
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
))
Input.displayName = "Input"