"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/Button"

interface AdmissionCTAProps {
  title: string
  subtitle: string
}

export function AdmissionCTA({ title, subtitle }: AdmissionCTAProps) {
  return (
    <div className="py-12 sm:py-16 bg-navy-600 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,%3Csvg width=%2760%27 height=%2760%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cpath d=%27M30 0L60 30L30 60L0 30Z%27 fill=%27none%27 stroke=%27%23D4A853%27 stroke-width=%270.5%27/%3E%3C/svg%3E')",
          backgroundSize: "60px 60px",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto px-4 text-center relative z-10"
      >
        <h2 className="font-display text-2xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">
          {title}
        </h2>
        <p className="text-navy-200 text-sm sm:text-base mb-6 sm:mb-8 max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
          <Link href="/admissions">
            <Button variant="accent" size="lg" className="w-full sm:w-auto hover:scale-[1.02]">
              Apply for Admission
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto border-white/30 text-white hover:border-gold-500 hover:bg-gold-500/10"
            >
              Schedule a Visit
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}