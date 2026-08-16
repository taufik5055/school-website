"use client"

import { useAuth } from "@/providers/AuthProvider"
import { LogOut, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/Button"

interface AdminTopbarProps {
  onMenuClick?: () => void
}

export function AdminTopbar({ onMenuClick }: AdminTopbarProps) {
  const { user, logout } = useAuth()

  return (
    <header className="h-16 bg-white border-b border-navy-100 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30 shrink-0">
      {/* Left: Mobile hamburger menu button */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-navy-600 hover:bg-navy-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-500/40"
          aria-label="Toggle navigation menu"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Right: User name, role badge, Logout button */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-navy-600 min-w-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-navy-50 border border-navy-100 flex items-center justify-center text-navy-600 shrink-0">
            <User size={14} />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-1.5 min-w-0">
            <span className="font-semibold text-navy-800 truncate max-w-[100px] sm:max-w-[160px]">
              {user?.name}
            </span>
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-gold-500/10 text-gold-700 border border-gold-500/20 w-fit">
              {user?.role}
            </span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={logout}
          className="text-navy-600 hover:text-navy-800 hover:bg-navy-50 text-xs sm:text-sm px-2.5 sm:px-3"
        >
          <LogOut size={14} className="sm:mr-1.5" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  )
}