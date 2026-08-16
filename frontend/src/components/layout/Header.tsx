"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { GraduationCap, Menu, X, Send } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/students-favourites", label: "Students' Favourites" },
  { href: "/academics", label: "Academics" },
  { href: "/gallery", label: "Gallery" },
  { href: "/admissions", label: "Admissions" },
  { href: "/notices", label: "Notices" },
  { href: "/contact", label: "Contact" },
]

interface HeaderProps {
  onApplyNow: () => void
}

export function Header({ onApplyNow }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  // Close drawer when route changes
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Prevent body scrolling when drawer is open & handle Escape key
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden"
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileOpen(false)
      }
      window.addEventListener("keydown", handleKeyDown)
      return () => {
        document.body.style.overflow = ""
        window.removeEventListener("keydown", handleKeyDown)
      }
    } else {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
        <div className="bg-white border-b border-navy-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-[72px]">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-lg bg-navy-600 flex items-center justify-center shadow-lg group-hover:shadow-gold-500/30 transition-shadow">
                  <GraduationCap className="text-gold-500" size={18} />
                </div>
                <div className="leading-tight">
                  <span className="font-display font-bold text-lg text-navy-600 tracking-tight">Greenwood</span>
                  <span className="block text-[11px] text-navy-400 font-medium tracking-widest uppercase">International Academy</span>
                </div>
              </Link>

              {/* Desktop Navigation (Unchanged) */}
              <nav className="hidden lg:flex items-center gap-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "nav-link text-sm font-medium text-navy-600 hover:text-navy-800 transition-colors",
                      pathname === item.href && "active"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-3">
                <Button variant="primary" size="sm" onClick={onApplyNow} className="hidden sm:inline-flex">
                  <Send size={12} /> Apply Now
                </Button>

                {/* Hamburger Toggle (Tablet & Mobile) */}
                <button
                  onClick={() => setMobileOpen(true)}
                  className="lg:hidden w-10 h-10 rounded-lg border border-navy-100 flex items-center justify-center hover:bg-navy-50 transition text-navy-600"
                  aria-label="Open navigation menu"
                >
                  <Menu size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Side Navigation Drawer (Tablet & Mobile) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-navy-900/40 backdrop-blur-sm z-50 lg:hidden"
            />

            {/* Slide-In Drawer Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="fixed inset-y-0 right-0 z-50 w-[82vw] max-w-sm bg-white shadow-2xl flex flex-col justify-between p-6 lg:hidden border-l border-navy-100"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-6 border-b border-navy-100 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-navy-600 flex items-center justify-center">
                      <GraduationCap className="text-gold-500" size={16} />
                    </div>
                    <div className="leading-tight">
                      <span className="font-display font-bold text-base text-navy-600 block">Greenwood</span>
                      <span className="block text-[10px] text-navy-400 font-medium tracking-widest uppercase">International Academy</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setMobileOpen(false)}
                    className="w-9 h-9 rounded-lg bg-navy-50 hover:bg-navy-100 flex items-center justify-center text-navy-600 transition"
                    aria-label="Close navigation menu"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Drawer Links */}
                <nav className="space-y-1.5">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200",
                          isActive
                            ? "bg-navy-600 text-white shadow-sm"
                            : "text-navy-600 hover:bg-navy-50 hover:text-navy-900"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />}
                      </Link>
                    )
                  })}
                </nav>
              </div>

              {/* Drawer Bottom Action */}
              <div className="pt-6 border-t border-navy-100">
                <Button
                  variant="primary"
                  className="w-full justify-center h-11 text-sm font-semibold shadow-md"
                  onClick={() => {
                    setMobileOpen(false)
                    onApplyNow()
                  }}
                >
                  <Send size={14} /> Apply Now
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}