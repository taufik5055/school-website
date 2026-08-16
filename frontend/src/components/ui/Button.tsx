import { forwardRef, type ButtonHTMLAttributes } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500/40 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-navy-600 text-white hover:bg-navy-700 shadow-lg shadow-navy-600/25",
        secondary: "border-2 border-navy-200 text-navy-600 hover:border-navy-400 hover:bg-navy-50",
        accent: "bg-gold-500 text-navy-800 hover:bg-gold-400 shadow-lg shadow-gold-500/30",
        ghost: "text-navy-600 hover:bg-navy-50",
        danger: "bg-red-600 text-white hover:bg-red-700",
      },
      size: { default: "h-10 px-5 py-2", sm: "h-8 px-3 text-xs", lg: "h-12 px-7 py-3", icon: "h-10 w-10" },
    },
    defaultVariants: { variant: "primary", size: "default" },
  }
)

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
))
Button.displayName = "Button"