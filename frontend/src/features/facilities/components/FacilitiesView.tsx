"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { AboutHero } from "@/features/about/components/AboutHero"
import { Building2, Cpu, BookOpen, ShieldCheck, Sparkles, Activity, CheckCircle2, ArrowRight, Compass } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { api } from "@/lib/api"
import type { FacilitiesContent } from "@/types"

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Building2, Cpu, BookOpen, ShieldCheck, Sparkles, Activity, CheckCircle2, Compass,
}

export function FacilitiesView() {
  const [data, setData] = useState<FacilitiesContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.facilities.get()
      .then((res) => setData(res))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load facilities content"))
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
        <p className="text-navy-500 text-sm">{error || "Facilities content not available."}</p>
      </div>
    )
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Hero — reuses existing AboutHero for visual consistency */}
      <AboutHero
        title={data.heroHeading}
        subtitle={data.heroDescription}
        image={data.heroImage || "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1600"}
      />

      {/* Environment / Overview Section */}
      {data.environmentHighlights && data.environmentHighlights.length > 0 && (
        <section className="py-16 bg-navy-50/50 border-b border-navy-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">
                {data.overviewTitle}
              </h2>
              <h3 className="text-3xl font-display font-bold text-navy-800">
                {data.overviewHeading}
              </h3>
              {data.overviewDescription && (
                <p className="mt-3 text-navy-600 text-sm sm:text-base">
                  {data.overviewDescription}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.environmentHighlights.map((item, idx) => {
                const IconComp = iconMap[item.icon || ""] || CheckCircle2

                return (
                  <motion.div
                    key={item.id}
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
                      {item.title}
                    </h4>
                    <p className="text-xs text-navy-500 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Facility Items Grid */}
      {data.facilityItems && data.facilityItems.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">
                Campus Spaces
              </h2>
              <h3 className="text-3xl font-display font-bold text-navy-800">
                Explore Our State-of-the-Art Facilities
              </h3>
              <p className="mt-3 text-navy-500 text-sm sm:text-base">
                Every facility is thoughtfully designed to inspire academic inquiry, artistic expression, and holistic development.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.facilityItems.map((facility, idx) => {
                const IconComp = iconMap[facility.icon || ""] || Building2

                return (
                  <motion.div
                    key={facility.id}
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
                        {facility.category && (
                          <span className="px-3 py-1 bg-navy-50 text-navy-700 text-xs font-semibold rounded-full border border-navy-100">
                            {facility.category}
                          </span>
                        )}
                      </div>

                      <h4 className="font-display font-bold text-xl text-navy-800 mb-2">
                        {facility.title}
                      </h4>

                      <p className="text-sm text-navy-500 leading-relaxed mb-6">
                        {facility.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-navy-50 flex items-center justify-between text-xs font-semibold text-gold-600">
                      <span>Modern Infrastructure</span>
                      <Building2 size={16} />
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      {data.ctaEnabled && (
        <section className="py-16 bg-navy-900 text-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-display font-bold mb-4">
              {data.ctaHeading || "Experience Our Campus In Person"}
            </h2>
            <p className="text-navy-200 text-sm sm:text-base max-w-xl mx-auto mb-8">
              {data.ctaDescription || "Book an exclusive guided tour to explore our smart classrooms, laboratories, athletic fields, and art studios."}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href={data.ctaDestination || "/admissions"}>
                <Button className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold gap-2">
                  <span>{data.ctaButtonLabel || "Book Campus Visit"}</span>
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
