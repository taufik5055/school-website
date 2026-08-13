"use client"

import { motion } from "framer-motion"
import { BookOpen, Heart, GraduationCap, Building2 } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { WhyChooseItem } from "@/types"

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  "book-open": BookOpen,
  "heart": Heart,
  "chalkboard-user": GraduationCap,
  "building-columns": Building2,
}

interface WhyChooseUsProps {
  items: WhyChooseItem[]
}

export function WhyChooseUs({ items }: WhyChooseUsProps) {
  return (
    <div className="pt-10 sm:pt-12 lg:pt-14 pb-6 sm:pb-8 lg:pb-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Why Choose Us"
          title="The Greenwood Difference"
          description="Four pillars that define our commitment to nurturing well-rounded, future-ready individuals."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {(items || []).map((item, i) => {
            const Icon = iconMap[item.icon] || BookOpen
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="hover-lift p-5 rounded-2xl bg-navy-50/50 border border-navy-100/60 flex flex-col justify-start"
              >
                <div className="flex items-center gap-3 mb-3 text-left">
                  <div
                    className={`w-9 h-9 rounded-lg ${
                      i % 2 === 0 ? "bg-navy-600" : "bg-gold-500"
                    } flex items-center justify-center flex-shrink-0 shadow-sm`}
                  >
                    <Icon className={i % 2 === 0 ? "text-gold-500" : "text-navy-600"} size={16} />
                  </div>
                  <h3 className="font-display font-bold text-base text-navy-800 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-navy-500 leading-relaxed text-left">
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