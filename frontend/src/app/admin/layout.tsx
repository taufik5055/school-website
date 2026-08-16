"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { AuthProvider, useAuth } from "@/providers/AuthProvider"
import { AdminSidebar } from "@/components/layout/AdminSidebar"
import { AdminTopbar } from "@/components/layout/AdminTopbar"
import { isAuthenticated } from "@/lib/auth"

const ADMIN_ONLY_ROUTES = ["/admin/users", "/admin/settings"]

function AdminContentGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, loading } = useAuth()
  const isLoginPage = pathname === "/admin/login"
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Close mobile drawer automatically when navigating to a new route
  useEffect(() => {
    setSidebarOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isLoginPage && !loading && (!user || !isAuthenticated())) {
      router.replace("/admin/login")
    }
  }, [isLoginPage, loading, user, router])

  // Role-based route protection: redirect Editors from admin-only pages
  useEffect(() => {
    if (!loading && user && user.role !== "ADMIN" && ADMIN_ONLY_ROUTES.some(r => pathname.startsWith(r))) {
      router.replace("/admin/dashboard")
    }
  }, [loading, user, pathname, router])

  if (isLoginPage) {
    return <>{children}</>
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-navy-50">
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!user && !isAuthenticated()) {
    return null
  }

  // Don't render admin-only pages for non-admin users (while redirect is in progress)
  if (user && user.role !== "ADMIN" && ADMIN_ONLY_ROUTES.some(r => pathname.startsWith(r))) {
    return null
  }

  return (
    <div className="flex min-h-screen bg-navy-50/50 w-full overflow-x-hidden">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 w-full">
        <AdminTopbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto w-full max-w-full">
          {children}
        </main>
      </div>
    </div>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AdminContentGuard>{children}</AdminContentGuard>
    </AuthProvider>
  )
}
