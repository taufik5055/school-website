"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Compass } from "lucide-react"
import { ExploreByInterest } from "@/features/experience/components/ExploreByInterest"
import { ExperienceCTA } from "@/features/experience/components/ExperienceCTA"
import { api } from "@/lib/api"
import type { ExperienceInterest } from "@/types"

export default function StudentsFavouritesPage() {
  const [interests, setInterests] = useState<ExperienceInterest[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        const res = await api.experience.getPublic()
        setInterests(res.interests || [])
      } catch (err) {
        console.error("Failed to load students' favourites data", err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gold-500" />
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Students' Favourites Hero */}
      <section className="relative pt-24 pb-16 overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold-500/15 via-navy-900/60 to-navy-900 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-6"
          >
            <Compass size={14} />
            <span>Discover What Students Love</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight max-w-4xl mx-auto leading-tight"
          >
            Students&apos; Favourites. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500">
              Explore Our Vibrant Campus Life.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-navy-200 max-w-2xl mx-auto leading-relaxed"
          >
            Explore our most popular programs, facilities, athletic fields, arts studios, and student leadership opportunities.
          </motion.p>
        </div>
      </section>

      {/* Interest Discovery Grid (Powered by ExperienceInterest) */}
      <ExploreByInterest interests={interests} />

      {/* Admissions CTA */}
      <ExperienceCTA />
    </main>
  )
}
