"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/providers/AuthProvider"
import { Button } from "@/components/ui/Button"
import { GraduationCap, Eye, EyeOff } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    try {
      await login(email, password)
      router.replace("/admin/dashboard")
    } catch {
      setError("Invalid email or password")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-50">
      <div className="w-full max-w-sm mx-4 p-8 rounded-2xl bg-white shadow-xl border border-navy-100">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-navy-600 flex items-center justify-center">
            <GraduationCap className="text-gold-500" size={18} />
          </div>
          <div>
            <span className="font-display font-bold text-lg text-navy-600">
              Admin Login
            </span>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@school.com"
              className="w-full h-11 px-4 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full h-11 pl-4 pr-11 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-600 transition"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}
          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </form>
        <p className="text-xs text-navy-300 text-center mt-6">
          Contact your administrator for access credentials.
        </p>
      </div>
    </div>
  )
}