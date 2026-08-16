"use client"

import { motion } from "framer-motion"
import { Trophy, Medal, Award, Star } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { Achievement } from "@/types"

interface AchievementsProps {
  achievements: Achievement[]
}

const decorIcons = [Trophy, Medal, Award, Star]

export function Achievements({ achievements }: AchievementsProps) {
  return (
    <div className="py-16 lg:py-24 bg-navy-600 relative overflow-hidden">
      {/* Decorative background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,%3Csvg width=%2760%27 height=%2760%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cpath d=%27M30 0L60 30L30 60L0 30Z%27 fill=%27none%27 stroke=%27%23D4A853%27 stroke-width=%270.5%27/%3E%3C/svg%3E')",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">
            Our Pride
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-3">
            Milestones & Achievements
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold-500/20 -translate-x-1/2 md:-translate-x-px" />

          <div className="space-y-10">
            {achievements.map((item, i) => {
              const DecorIcon = decorIcons[i % decorIcons.length]
              const isEven = i % 2 === 0

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="relative flex items-start gap-6"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                    <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center shadow-lg shadow-gold-500/30">
                      <DecorIcon className="text-navy-800" size={14} />
                    </div>
                  </div>

                  {/* Card — alternating sides on desktop */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-24px)] ${
                      isEven ? "md:mr-auto md:pr-0" : "md:ml-auto md:pl-0"
                    }`}
                  >
                    <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover-lift">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold text-gold-400 tracking-wide">
                          {item.year}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-white text-base mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-navy-200 leading-relaxed">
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
    </div>
  )
}