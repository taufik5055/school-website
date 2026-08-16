"use client"

import { motion } from "framer-motion"
import {
  Baby,
  GraduationCap,
  School,
  FlaskConical,
  BookOpenCheck,
  Palette,
  Calculator,
  Microscope,
} from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { Programme } from "@/types"

interface ProgrammesProps {
  programmes: Programme[]
}

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  "baby": Baby,
  "child": School,
  "user-graduate": GraduationCap,
  "flask-conical": FlaskConical,
  "book-open-check": BookOpenCheck,
  "palette": Palette,
  "calculator": Calculator,
  "microscope": Microscope,
}

export function Programmes({ programmes }: ProgrammesProps) {
  return (
    <div className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Programmes"
          title="Academic Pathways"
          description="Structured, age-appropriate curricula designed to spark curiosity and build deep competence at every stage."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {programmes.map((prog, i) => {
            const Icon = iconMap[prog.icon] || BookOpenCheck
            const isEven = i % 2 === 0

            return (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="hover-lift p-8 rounded-2xl bg-white border border-navy-100 shadow-sm flex gap-6"
              >
                <div
                  className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    isEven ? "bg-gold-500/10" : "bg-navy-600/10"
                  }`}
                >
                  <Icon
                    className={isEven ? "text-gold-600" : "text-navy-600"}
                    size={28}
                  />
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl text-navy-#1B2A4A mb-2">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-navy-400 leading-relaxed mb-3">
F                   {prog.text}
                  </p>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      isEven
                        ? "text-gold-600 bg-gold-50"
                        : "text-navy-600 bg-navy-50"
                    }`}
                  >
                    {prog.ageRange}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}