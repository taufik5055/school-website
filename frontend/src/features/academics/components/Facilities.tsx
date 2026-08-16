"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import {
  MonitorSmartphone,
  FlaskConical,
  BookOpen,
  Waves,
  Dumbbell,
  Theater,
  TreePalm,
  Building2,
  Wifi,
  Utensils,
} from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { Facility } from "@/types"
import { cloudinaryLoader } from "@/lib/cloudinary"

interface FacilitiesProps {
  facilities: Facility[]
}

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  "monitor-smartphone": MonitorSmartphone,
  "flask-conical": FlaskConical,
  "book-open": BookOpen,
  "waves": Waves,
  "dumbbell": Dumbbell,
  "theatre": Theater,
  "tree-palm": TreePalm,
  "building-columns": Building2,
  "wifi": Wifi,
  "utensils": Utensils,
}

export function Facilities({ facilities }: FacilitiesProps) {
  if (facilities.length === 0) return null

  return (
    <div className="py-16 lg:py-24 bg-navy-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Infrastructure"
          title="Campus Facilities"
          description="World-class infrastructure that supports academic excellence and holistic development."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((item, i) => {
            const Icon = iconMap[item.icon] || Building2
            const isEven = i % 2 === 0

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                className="hover-lift rounded-2xl bg-white border border-navy-100/60 shadow-sm overflow-hidden"
              >
                {/* Image */}
                {item.image ? (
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
                    {/* Icon overlay */}
                    <div className="absolute bottom-4 left-4">
                      <div className="w-10 h-10 rounded-lg glass flex items-center justify-center">
                        <Icon className="text-navy-600" size={18} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-20 bg-gradient-to-r from-navy-50 to-gold-50 flex items-center justify-center">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isEven ? "bg-navy-600" : "bg-gold-500"
                      }`}
                    >
                      <Icon
                        className={isEven ? "text-gold-500" : "text-navy-600"}
                        size={22}
                      />
                    </div>
                  </div>
                )}

                <div className="p-5">
                  <h3 className="font-display font-bold text-base text-navy-600 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-navy-400 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}