"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"
import Image from "next/image"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { Testimonial } from "@/types"

interface TestimonialsProps { items: Testimonial[] }

export function Testimonials({ items }: TestimonialsProps) {
  return (
    <div className="py-20 lg:py-28 bg-gradient-to-b from-white to-navy-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Testimonials" title="Voices of Our Community" />
        <div className="grid md:grid-cols-3 gap-6">
          {(items || []).map((item, i) => {
            const rating = item.rating || 5
            return (
              <motion.div key={item.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="hover-lift p-6 rounded-2xl bg-white border border-navy-100/60 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => {
                    const isFilled = j < rating
                    return (
                      <Star
                        key={j}
                        size={14}
                        className={isFilled ? "text-gold-500 fill-gold-500" : "text-navy-200"}
                      />
                    )
                  })}
                </div>
                <p className="text-navy-500 text-sm leading-relaxed mb-5">&quot;{item.text}&quot;</p>
                <div className="flex items-center gap-3">
                  {item.image && <Image src={item.image} alt={item.name} width={40} height={40} className="w-10 h-10 rounded-full object-cover" />}
                  <div><p className="font-semibold text-sm text-navy-600">{item.name}</p><p className="text-xs text-navy-400">{item.role}</p></div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}