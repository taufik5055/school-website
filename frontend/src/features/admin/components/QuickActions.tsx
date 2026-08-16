"use client"

import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  Plus,
  Bell,
  FolderOpen,
  Settings,
  Upload,
  FileText,
  ExternalLink,
} from "lucide-react"

interface QuickAction {
  label: string
  description: string
  icon: React.ComponentType<{ className?: string; size?: number }>
  href: string
  variant: "primary" | "secondary"
}

interface QuickActionsProps {
  customActions?: QuickAction[]
}

const defaultActions: QuickAction[] = [
  {
    label: "New Notice",
    description: "Publish a notice or announcement",
    icon: Bell,
    href: "/admin/notices",
    variant: "primary",
  },
  {
    label: "Upload Media",
    description: "Add images to the media library",
    icon: Upload,
    href: "/admin/media",
    variant: "secondary",
  },
  {
    label: "Gallery Album",
    description: "Create a new photo album",
    icon: FolderOpen,
    href: "/admin/gallery",
    variant: "secondary",
  },
  {
    label: "Edit Home",
    description: "Update homepage content",
    icon: FileText,
    href: "/admin/home",
    variant: "primary",
  },
  {
    label: "Site Settings",
    description: "Configure website settings",
    icon: Settings,
    href: "/admin/settings",
    variant: "secondary",
  },
  {
    label: "View Site",
    description: "Open the public website",
    icon: ExternalLink,
    href: "/",
    variant: "primary",
  },
]

export function QuickActions({ customActions }: QuickActionsProps) {
  const router = useRouter()
  const actions = customActions || defaultActions

  const handleAction = (href: string) => {
    if (href === "/") {
      window.open(href, "_blank")
    } else {
      router.push(href)
    }
  }

  return (
    <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm">
      <h2 className="font-display font-bold text-lg text-navy-600 mb-5">
        Quick Actions
      </h2>

      <div className="grid sm:grid-cols-2 gap-3">
        {actions.map((action, i) => {
          const Icon = action.icon
          const isPrimary = action.variant === "primary"

          return (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
              onClick={() => handleAction(action.href)}
              className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all duration-200 group ${
                isPrimary
                  ? "bg-navy-600 text-white border-navy-600 hover:bg-navy-700"
                  : "bg-white text-navy-600 border-navy-100 hover:border-gold-300 hover:bg-gold-50/30"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isPrimary
                    ? "bg-gold-500/20"
                    : "bg-navy-50 group-hover:bg-gold-500/10"
                }`}
              >
                <Icon
                  className={isPrimary ? "text-gold-400" : "text-navy-500 group-hover:text-gold-600"}
                  size={18}
                />
              </div>
              <div>
                <p
                  className={`text-sm font-semibold ${
                    isPrimary ? "text-white" : "text-navy-600"
                  }`}
                >
                  {action.label}
                </p>
                <p
                  className={`text-xs mt-0.5 ${
                    isPrimary ? "text-navy-200" : "text-navy-400"
                  }`}
                >
                  {action.description}
                </p>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}