"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

export function ExperienceHero() {
  return (
    <section className="relative pt-24 pb-16 overflow-hidden bg-navy-900 text-white">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold-500/15 via-navy-900/60 to-navy-900 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-6"
        >
          <Sparkles size={14} />
          <span>Experience Our School</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight max-w-4xl mx-auto leading-tight"
        >
          Experience the Journey. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500">
            Discover the Possibilities.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-navy-200 max-w-2xl mx-auto leading-relaxed"
        >
          Most school websites tell parents about the school. Our website lets you experience how a student grows, explores, and achieves through every stage of development.
        </motion.p>
      </div>
    </section>
  )
}
