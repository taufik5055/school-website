"use client"

import { motion } from "framer-motion"
import { BookOpen, Heart, GraduationCap, Building2 } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { WhyChooseItem } from "@/types"

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  "book-open": BookOpen, "heart": Heart, "chalkboard-user": GraduationCap, "building-columns": Building2,
}

interface WhyChooseUsProps { items: WhyChooseItem[] }

export function WhyChooseUs({ items }: WhyChooseUsProps) {
  return (
    <div className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Why Choose Us" title="The Greenwood Difference" description="Four pillars that define our commitment to nurturing well-rounded, future-ready individuals." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {(items || []).map((item, i) => {
            const Icon = iconMap[item.icon] || BookOpen
            return (
              <motion.div key={item.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="hover-lift p-6 rounded-2xl bg-navy-50/50 border border-navy-100/60 text-center">
                <div className={`w-14 h-14 rounded-xl ${i % 2 === 0 ? "bg-navy-600" : "bg-gold-500"} flex items-center justify-center mx-auto mb-5 shadow-lg`}>
                  <Icon className={i % 2 === 0 ? "text-gold-500" : "text-navy-600"} size={22} />
                </div>
                <h3 className="font-display font-bold text-lg text-navy-600 mb-2">{item.title}</h3>
                <p className="text-sm text-navy-400 leading-relaxed">{item.text}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}