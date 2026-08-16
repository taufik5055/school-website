"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"
import { isAuthenticated, getToken, setToken, removeToken, getUserRole } from "@/lib/auth"
import type { User } from "@/types"

interface AuthContextType {
  user: User | null
  role: string | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  const logout = useCallback(() => {
    removeToken()
    setUser(null)
    if (typeof window !== "undefined") {
      router.push("/admin/login")
    }
  }, [router])

  useEffect(() => {
    if (isAuthenticated()) {
      api.auth.me().then(setUser).catch(logout).finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [logout])

  const login = async (email: string, password: string) => {
    const result = await api.auth.login(email, password)
    setToken(result.token)
    setUser(result.user)
  }

  return (
    <AuthContext.Provider value={{ user, role: getUserRole(), loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}