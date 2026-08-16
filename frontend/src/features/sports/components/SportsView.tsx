"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { AboutHero } from "@/features/about/components/AboutHero"
import { Trophy, Activity, Award, Shield, Users, Sparkles, CheckCircle2, ArrowRight, Compass } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { api } from "@/lib/api"
import type { SportsContent } from "@/types"

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Trophy, Activity, Award, Shield, Users, Sparkles, CheckCircle2, Compass,
}

export function SportsView() {
  const [data, setData] = useState<SportsContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.sports.get()
      .then((res) => setData(res))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load sports content"))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px] bg-white">
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="min-h-[300px] flex items-center justify-center bg-white">
        <p className="text-navy-500 text-sm">{error || "Sports content not available."}</p>
      </div>
    )
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Hero — reuses existing AboutHero for visual consistency */}
      <AboutHero
        title={data.heroHeading}
        subtitle={data.heroDescription}
        image={data.heroImage || "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1600"}
      />

      {/* Philosophy Section */}
      {data.philosophyPillars && data.philosophyPillars.length > 0 && (
        <section className="py-16 bg-navy-50/50 border-b border-navy-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">
                {data.philosophyTitle}
              </h2>
              <h3 className="text-3xl font-display font-bold text-navy-800">
                {data.philosophyHeading}
              </h3>
              {data.philosophyDescription && (
                <p className="mt-3 text-navy-600 text-sm sm:text-base">
                  {data.philosophyDescription}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.philosophyPillars.map((pillar, idx) => {
                const IconComp = iconMap[pillar.icon || ""] || CheckCircle2

                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="bg-white rounded-2xl p-6 border border-navy-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600 mb-4">
                      <IconComp size={20} />
                    </div>
                    <h4 className="font-display font-bold text-base text-navy-800 mb-2">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-navy-500 leading-relaxed">
                      {pillar.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Sports Disciplines Grid */}
      {data.disciplines && data.disciplines.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">
                Programs & Disciplines
              </h2>
              <h3 className="text-3xl font-display font-bold text-navy-800">
                Explore Our Athletic Facilities & Sports
              </h3>
              <p className="mt-3 text-navy-500 text-sm sm:text-base">
                From beginner fitness clubs to competitive varsity squads, we provide top-tier facilities and coaching for all age levels.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.disciplines.map((sport, idx) => {
                const IconComp = iconMap[sport.icon || ""] || Activity

                return (
                  <motion.div
                    key={sport.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="bg-white rounded-2xl border border-navy-100 p-6 shadow-sm hover:border-gold-300 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600">
                          <IconComp size={24} />
                        </div>
                        {sport.category && (
                          <span className="px-3 py-1 bg-navy-50 text-navy-700 text-xs font-semibold rounded-full border border-navy-100">
                            {sport.category}
                          </span>
                        )}
                      </div>

                      <h4 className="font-display font-bold text-xl text-navy-800 mb-2">
                        {sport.title}
                      </h4>

                      <p className="text-sm text-navy-500 leading-relaxed mb-6">
                        {sport.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-navy-50 flex items-center justify-between text-xs font-semibold text-gold-600">
                      <span>Professional Coaching Included</span>
                      <Trophy size={16} />
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Coaching & Training Section */}
      {data.coachingDescription && (
        <section className="py-16 bg-navy-50/50 border-t border-navy-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">
                  {data.coachingTitle}
                </h2>
                <h3 className="text-3xl font-display font-bold text-navy-800 mb-4">
                  Expert Coaching & Training
                </h3>
                <p className="text-navy-600 text-sm sm:text-base mb-6">
                  {data.coachingDescription}
                </p>

                {data.coachingHighlights && data.coachingHighlights.length > 0 && (
                  <ul className="space-y-3">
                    {data.coachingHighlights.map((highlight, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: idx * 0.08 }}
                        className="flex items-center gap-3 text-sm text-navy-700"
                      >
                        <div className="w-6 h-6 rounded-lg bg-gold-50 border border-gold-200 flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 size={14} className="text-gold-600" />
                        </div>
                        {highlight}
                      </motion.li>
                    ))}
                  </ul>
                )}
              </div>

              {data.coachingImage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="rounded-2xl overflow-hidden border border-navy-100 shadow-sm"
                >
                  <img
                    src={data.coachingImage}
                    alt={data.coachingTitle}
                    className="w-full h-80 object-cover"
                  />
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Achievements Section */}
      {data.achievements && data.achievements.length > 0 && (
        <section className="py-16 bg-white border-t border-navy-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">
                Competitions & Achievements
              </h2>
              <h3 className="text-3xl font-display font-bold text-navy-800">
                Our Proud Athletic Record
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.achievements.map((achievement, idx) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-navy-50/50 rounded-2xl p-6 border border-navy-100"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600">
                      <Award size={20} />
                    </div>
                    {achievement.year && (
                      <span className="text-xs font-semibold text-navy-400 bg-white px-3 py-1 rounded-full border border-navy-100">
                        {achievement.year}
                      </span>
                    )}
                  </div>
                  <h4 className="font-display font-bold text-base text-navy-800 mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-xs text-navy-500 leading-relaxed">
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      {data.ctaEnabled && (
        <section className="py-16 bg-navy-900 text-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-display font-bold mb-4">
              {data.ctaHeading || "Discover Your Child's Potential in Sports"}
            </h2>
            <p className="text-navy-200 text-sm sm:text-base max-w-xl mx-auto mb-8">
              {data.ctaDescription || "Schedule a campus tour to explore our athletic fields, swimming pools, and indoor sports complexes in person."}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href={data.ctaDestination || "/admissions"}>
                <Button className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold gap-2">
                  <span>{data.ctaButtonLabel || "Apply for Admissions"}</span>
                  <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/experience">
                <Button variant="ghost" className="border border-navy-600 text-navy-100 hover:bg-navy-800">
                  Back to Experience Journey
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
