"use client"

import { useAuth } from "@/providers/AuthProvider"
import { LogOut, User } from "lucide-react"
import { Button } from "@/components/ui/Button"

export function AdminTopbar() {
  const { user, logout } = useAuth()

  return (
    <div className="h-16 bg-white border-b border-navy-100 flex items-center justify-between px-6">
      <div />
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-navy-600"><User size={14} /><span className="font-medium">{user?.name}</span><span className="text-navy-400">({user?.role})</span></div>
        <Button variant="ghost" size="sm" onClick={logout}><LogOut size={14} /> Logout</Button>
      </div>
    </div>
  )
}