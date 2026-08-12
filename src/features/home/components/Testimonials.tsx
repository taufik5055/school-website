"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import Image from "next/image"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { Testimonial } from "@/types"

interface TestimonialsProps {
  items: Testimonial[]
}

export function Testimonials({ items }: TestimonialsProps) {
  return (
    <div className="py-16 lg:py-24 bg-gradient-to-b from-white to-navy-50/40 border-b border-navy-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Community Voices"
          title="What Families Say"
          description="Thoughts from parents and students who connected with us."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {(items || []).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="hover-lift p-6 rounded-2xl bg-white border border-navy-100/60 shadow-sm flex flex-col justify-between"
            >
              <div>
                <Quote size={20} className="text-gold-500/60 mb-3" />
                <p className="text-navy-600 text-sm leading-relaxed mb-6 italic">
                  "{item.text}"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-navy-50">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover border border-navy-100"
                  />
                )}
                <div>
                  <p className="font-semibold text-sm text-navy-800">{item.name}</p>
                  <p className="text-xs text-navy-400 font-medium">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}