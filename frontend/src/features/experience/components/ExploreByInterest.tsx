"use client"

import { motion } from "framer-motion"
import { BookOpen, Activity, Palette, Cpu, Users, Building2, Compass, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import type { ExperienceInterest } from "@/types"

interface ExploreByInterestProps {
  interests: ExperienceInterest[]
}

const interestIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  BookOpen,
  Activity,
  Palette,
  Cpu,
  Users,
  Building2,
  Compass,
}

export function ExploreByInterest({ interests }: ExploreByInterestProps) {
  if (!interests || interests.length === 0) return null

  return (
    <section className="py-20 bg-navy-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">
            Students' Favourites — Direct Discovery
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-navy-800">
            What Would You Like to Explore?
          </h3>
          <p className="mt-4 text-sm sm:text-base text-navy-500">
            Know exactly what you are looking for? Jump straight to your field of interest below.
          </p>
        </div>

        {/* Interests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {interests.map((item, idx) => {
            const IconComp = interestIconMap[item.icon || ""] || Compass
            const targetUrl = item.sourceReference || item.ctaLink || "/academics"

            return (
              <Link key={item.id} href={targetUrl} className="block focus:outline-none focus:ring-2 focus:ring-gold-500/40 rounded-2xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group relative bg-white rounded-2xl border border-navy-100 p-6 shadow-sm hover:shadow-md hover:border-gold-300 transition-all flex flex-col justify-between h-full"
                >
                  <div>
                    {/* Image / Header */}
                    {item.image && (
                      <div className="w-full h-36 rounded-xl overflow-hidden mb-5 bg-navy-100">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}

                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600 group-hover:bg-gold-500 group-hover:text-navy-900 transition-colors">
                        <IconComp size={20} />
                      </div>
                      <h4 className="font-display font-bold text-lg text-navy-800 group-hover:text-gold-600 transition-colors">
                        {item.title}
                      </h4>
                    </div>

                    {item.description && (
                      <p className="text-sm text-navy-500 leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-6 mt-4 border-t border-navy-50 flex items-center justify-between text-xs font-semibold text-navy-700 group-hover:text-gold-600">
                    <span>{item.ctaLabel || "Explore Category"}</span>
                    <div className="p-2 rounded-lg bg-navy-50 group-hover:bg-gold-500 group-hover:text-navy-900 transition-colors flex items-center gap-1">
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                </motion.div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
