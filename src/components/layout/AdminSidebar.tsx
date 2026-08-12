"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Home, Info, GraduationCap, FileText, Image, Bell, Inbox, Settings, Users, FolderOpen, Calendar, Compass, Activity, Building2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/providers/AuthProvider"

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

export function AdminSidebar() {
  const pathname = usePathname()
  const { user } = useAuth()
  const isAdmin = user?.role === "ADMIN"

  const visibleItems = menuItems.filter(item => !item.adminOnly || isAdmin)

  return (
    <aside className="w-64 bg-navy-800 border-r border-navy-700 min-h-screen pt-8 px-4">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-9 h-9 rounded-lg bg-gold-500 flex items-center justify-center"><GraduationCap className="text-navy-800" size={16} /></div>
        <div><span className="font-display font-bold text-white text-sm">Greenwood</span><span className="block text-[9px] text-navy-400 tracking-widest uppercase">Admin Panel</span></div>
      </div>
      <nav className="space-y-1">
        {visibleItems.map(item => (
          <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors", pathname === item.href ? "bg-gold-500/15 text-gold-500" : "text-navy-300 hover:bg-navy-700 hover:text-white")}>
            <item.icon size={16} />{item.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}