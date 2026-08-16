"use client"

import { motion } from "framer-motion"
import {
  Microchip,
  Languages,
  Palette,
  Globe2,
  Brain,
  ChartLine,
  ShieldCheck,
  HeartHandshake,
  BookOpenCheck,
  Dumbbell,
} from "lucide-react"
import type { CurriculumHighlight } from "@/types"

interface CurriculumHighlightsProps {
  highlights: CurriculumHighlight[]
  title?: string
}

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  "microchip": Microchip,
  "language": Languages,
  "palette": Palette,
  "earth-asia": Globe2,
  "brain": Brain,
  "chart-line": ChartLine,
  "shield-check": ShieldCheck,
  "heart-handshake": HeartHandshake,
  "book-open-check": BookOpenCheck,
  "dumbbell": Dumbbell,
}

export function CurriculumHighlights({
  highlights,
  title = "Curriculum Highlights",
}: CurriculumHighlightsProps) {
  return (
    <div className="py-16 bg-navy-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl font-bold text-white">
            {title}
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, i) => {
            const Icon = iconMap[item.icon] || BookOpenCheck

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                className="p-6 rounded-xl bg-white/5 border border-white/10 hover-lift"
              >
                <Icon className="text-gold-400 mb-4" size={28} />
                <h3 className="font-display font-bold text-white text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-navy-200 leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}