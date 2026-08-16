"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Home,
  Info,
  GraduationCap,
  FileText,
  Image,
  Bell,
  Inbox,
  Settings,
  Users,
  FolderOpen,
  Calendar,
  Compass,
  Activity,
  Building2,
  X,
  LogOut,
  User as UserIcon,
  Shield,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/providers/AuthProvider"
import { Button } from "@/components/ui/Button"

const menuItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard, adminOnly: false },
  { href: "/admin/home", label: "Home", icon: Home, adminOnly: false },
  { href: "/admin/about", label: "About Us", icon: Info, adminOnly: false },
  { href: "/admin/academics", label: "Academics", icon: GraduationCap, adminOnly: false },
  { href: "/admin/admissions", label: "Admissions", icon: FileText, adminOnly: false },
  { href: "/admin/students-favourites", label: "Students' Favourites", icon: Compass, adminOnly: false },
  { href: "/admin/sports", label: "Sports & Athletics", icon: Activity, adminOnly: false },
  { href: "/admin/facilities", label: "Campus & Facilities", icon: Building2, adminOnly: false },
  { href: "/admin/events", label: "Events", icon: Calendar, adminOnly: false },
  { href: "/admin/notices", label: "Notices", icon: Bell, adminOnly: false },
  { href: "/admin/gallery", label: "Gallery", icon: Image, adminOnly: false },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox, adminOnly: false },
  { href: "/admin/media", label: "Media", icon: FolderOpen, adminOnly: false },
  { href: "/admin/settings", label: "Settings", icon: Settings, adminOnly: true },
  { href: "/admin/users", label: "Users", icon: Users, adminOnly: true },
]

interface AdminSidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export function AdminSidebar({ isOpen = false, onClose }: AdminSidebarProps) {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const isAdmin = user?.role === "ADMIN"

  const visibleItems = menuItems.filter((item) => !item.adminOnly || isAdmin)

  const NavContent = () => (
    <>
      <div className="flex items-center justify-between mb-8 px-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gold-500 flex items-center justify-center">
            <GraduationCap className="text-navy-800" size={18} />
          </div>
          <div>
            <span className="font-display font-bold text-white text-sm">Greenwood</span>
            <span className="block text-[9px] text-navy-400 tracking-widest uppercase">Admin Panel</span>
          </div>
        </div>
        {/* Close button for mobile drawer */}
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-700 transition-colors"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="space-y-1 flex-1 overflow-y-auto pr-1">
        {visibleItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-gold-500/15 text-gold-400 font-semibold"
                  : "text-navy-300 hover:bg-navy-700/80 hover:text-white"
              )}
            >
              <item.icon size={18} className={isActive ? "text-gold-400" : "text-navy-400"} />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Mobile-only profile & logout footer */}
      <div className="lg:hidden pt-4 mt-4 border-t border-navy-700/80 space-y-3">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-navy-700 flex items-center justify-center text-gold-400">
            <UserIcon size={16} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
            <p className="text-[10px] text-navy-400 font-medium tracking-wide flex items-center gap-1">
              <Shield size={10} className="text-gold-400" />
              {user?.role}
            </p>
          </div>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            onClose?.()
            logout()
          }}
          className="w-full justify-start text-xs border-navy-700 text-navy-300 hover:bg-navy-700 hover:text-white"
        >
          <LogOut size={14} className="mr-2" />
          Logout
        </Button>
      </div>
    </>
  )

  return (
    <>
      {/* Desktop Sidebar (Persistent) */}
      <aside className="hidden lg:flex flex-col w-64 bg-navy-800 border-r border-navy-700 min-h-screen h-full pt-6 pb-6 px-4 shrink-0 sticky top-0 self-start">
        <NavContent />
      </aside>

      {/* Mobile / Tablet Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-navy-900/70 backdrop-blur-sm transition-opacity"
            onClick={onClose}
          />
          {/* Slide-out Drawer Panel */}
          <aside className="relative z-10 w-72 max-w-[85vw] bg-navy-800 border-r border-navy-700 p-5 flex flex-col justify-between shadow-2xl h-full overflow-y-auto">
            <NavContent />
          </aside>
        </div>
      )}
    </>
  )
}