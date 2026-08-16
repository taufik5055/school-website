"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import {
  Building2,
  MonitorSmartphone,
  FlaskConical,
  BookOpen,
  Waves,
  Dumbbell,
  TreePalm,
  Theater,
} from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { InfrastructureItem } from "@/types"
import { cloudinaryLoader } from "@/lib/cloudinary"

interface InfrastructureProps {
  items: InfrastructureItem[]
}

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  "building-columns": Building2,
  "monitor-smartphone": MonitorSmartphone,
  "flask-conical": FlaskConical,
  "book-open": BookOpen,
  "waves": Waves,
  "dumbbell": Dumbbell,
  "tree-palm": TreePalm,
  "theatre": Theater,
}

export function Infrastructure({ items }: InfrastructureProps) {
  return (
    <div className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Facilities"
          title="World-Class Infrastructure"
          description="State-of-the-art facilities designed to inspire learning, creativity, and athletic excellence."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => {
            const Icon = iconMap[item.icon] || Building2

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="hover-lift rounded-2xl bg-white border border-navy-100/60 shadow-sm overflow-hidden"
              >
                {/* Image */}
                {item.image && (
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={600}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      loader={cloudinaryLoader}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-600/30 to-transparent" />
                  </div>
                )}

                {/* Content */}
                <div className="p-5 flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="text-gold-600" size={20} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-navy-600 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-navy-400 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}