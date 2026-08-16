"use client"

import { motion } from "framer-motion"
import {
  Scale,
  Lightbulb,
  Handshake,
  Target,
  ShieldCheck,
  HeartHandshake,
  BookOpenCheck,
  Sparkles,
} from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { CoreValue } from "@/types"

interface CoreValuesProps {
  values: CoreValue[]
}

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
   "scale-balanced": Scale,
  "lightbulb": Lightbulb,
  "handshake": Handshake,
  "bullseye": Target,
  "shield-check": ShieldCheck,
  "heart-handshake": HeartHandshake,
  "book-open-check": BookOpenCheck,
  "sparkles": Sparkles,
}

export function CoreValues({ values }: CoreValuesProps) {
  return (
    <div className="py-16 lg:py-24 bg-navy-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Core Values"
          title="The Pillars We Stand On"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, i) => {
            const Icon = iconMap[value.icon] || Scale

            return (
              <motion.div
                key={value.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="hover-lift p-6 rounded-2xl bg-gradient-to-br from-navy-600 to-navy-700 text-white text-center shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-500/20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-gold-400" size={20} />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-navy-200 leading-relaxed">
                  {value.text}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}