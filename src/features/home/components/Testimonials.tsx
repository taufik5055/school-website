"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import Image from "next/image"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { cloudinaryLoader } from "@/lib/cloudinary"
import type { Testimonial } from "@/types"

interface TestimonialsProps {
  items: Testimonial[]
}

export function Testimonials({ items }: TestimonialsProps) {
  return (
    <div className="pt-6 sm:pt-8 lg:pt-10 pb-14 lg:pb-18 bg-gradient-to-b from-white to-navy-50/40 border-b border-navy-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Community Voices"
          title="What Families Say"
          description="Thoughts from parents and students who connected with us."
        />
        <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
          {(items || []).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="hover-lift p-5 sm:p-6 rounded-2xl bg-white border border-navy-100/60 shadow-sm flex flex-col justify-between"
            >
              <div>
                <Quote size={18} className="text-gold-500/60 mb-2.5" />
                <p className="text-navy-600 text-sm leading-relaxed mb-5 italic">
                  "{item.text}"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3.5 border-t border-navy-50">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="w-9 h-9 rounded-full object-cover border border-navy-100 flex-shrink-0"
                    loader={cloudinaryLoader}
                  />
                )}
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-navy-800 truncate">{item.name}</p>
                  <p className="text-xs text-navy-400 font-medium truncate">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}