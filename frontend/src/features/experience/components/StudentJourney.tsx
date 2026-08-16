"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Compass, GraduationCap, TrendingUp, Trophy, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/Button"
import type { ExperienceStage } from "@/types"

interface StudentJourneyProps {
  stages: ExperienceStage[]
}

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Sparkles,
  Compass,
  GraduationCap,
  TrendingUp,
  Trophy,
}

export function StudentJourney({ stages }: StudentJourneyProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  if (!stages || stages.length === 0) return null

  const activeStage = stages[selectedIndex] || stages[0]
  const IconComponent = iconMap[activeStage.icon || ""] || Sparkles

  return (
    <section id="journey" className="py-16 lg:py-22 bg-white border-b border-navy-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12">
          <h2 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-2.5">
            Student Growth Journey
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-navy-800">
            How a Student Grows Through Our School
          </h3>
          <p className="mt-3 text-sm sm:text-base text-navy-500 leading-relaxed">
            Explore how curiosity turns into knowledge, leadership, and lifelong excellence through every stage of development.
          </p>
        </div>

        {/* Horizontal Timeline Stage Switcher (Desktop & Tablet) */}
        <div className="relative mb-10 hidden md:block">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-navy-100 -translate-y-1/2 z-0" />
          <div className="relative z-10 flex items-center justify-between max-w-4xl mx-auto">
            {stages.map((stage, idx) => {
              const StageIcon = iconMap[stage.icon || ""] || Sparkles
              const isSelected = idx === selectedIndex

              return (
                <button
                  key={stage.id}
                  onClick={() => setSelectedIndex(idx)}
                  className="group flex flex-col items-center focus:outline-none"
                >
                  <div
                    className={`w-13 h-13 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      isSelected
                        ? "bg-gold-500 text-navy-900 shadow-lg shadow-gold-500/25 scale-110"
                        : "bg-white border-2 border-navy-200 text-navy-500 hover:border-gold-400 hover:text-gold-600"
                    }`}
                  >
                    <StageIcon size={22} />
                  </div>
                  <span
                    className={`mt-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      isSelected ? "text-gold-600 font-bold" : "text-navy-400 group-hover:text-navy-700"
                    }`}
                  >
                    {stage.title}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Mobile Stage Selector Pills */}
        <div className="flex md:hidden overflow-x-auto gap-2 pb-3 mb-6 snap-x">
          {stages.map((stage, idx) => (
            <button
              key={stage.id}
              onClick={() => setSelectedIndex(idx)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-colors snap-start ${
                idx === selectedIndex
                  ? "bg-gold-500 text-navy-900 shadow-sm"
                  : "bg-navy-50 text-navy-600 hover:bg-navy-100"
              }`}
            >
              {stage.title}
            </button>
          ))}
        </div>

        {/* Stage Content Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="bg-navy-50/60 rounded-3xl border border-navy-100 p-6 sm:p-8 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
          >
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-600">
                  <IconComponent size={18} />
                </div>
                <span className="text-xs font-semibold text-gold-600 uppercase tracking-widest">
                  Stage {selectedIndex + 1} of {stages.length}
                </span>
              </div>

              <h4 className="text-2xl sm:text-3xl font-display font-bold text-navy-800">
                {activeStage.title}
              </h4>

              <p className="text-sm sm:text-base text-navy-600 leading-relaxed italic border-l-2 border-gold-500 pl-4">
                "{activeStage.shortDescription || activeStage.description}"
              </p>

              <p className="text-sm text-navy-500 leading-relaxed">
                {activeStage.description}
              </p>

              {/* Key Highlights */}
              {activeStage.highlights && activeStage.highlights.length > 0 && (
                <div className="space-y-2 pt-1">
                  <h5 className="text-xs font-semibold text-navy-700 uppercase tracking-wider">
                    Key Stage Highlights:
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeStage.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-center gap-2 text-xs text-navy-600">
                        <CheckCircle2 size={14} className="text-gold-500 flex-shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* Stage CTAs */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                {selectedIndex < stages.length - 1 ? (
                  <Button
                    onClick={() => setSelectedIndex((prev) => Math.min(prev + 1, stages.length - 1))}
                    className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold gap-2 shadow-md shadow-gold-500/20"
                  >
                    <span>{activeStage.ctaLabel || "Continue Journey"}</span>
                    <ArrowRight size={16} />
                  </Button>
                ) : (
                  <Link href={activeStage.ctaLink || "/admissions"}>
                    <Button className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold gap-2 shadow-md shadow-gold-500/20">
                      <span>{activeStage.ctaLabel || "Begin Your Application"}</span>
                      <ArrowRight size={16} />
                    </Button>
                  </Link>
                )}

                {/* Secondary Detail CTA (Navigates to CMS-configured authoritative page in same tab) */}
                <Link href={activeStage.sourceReference || (activeStage.ctaLink && !["/experience", "/students-favourites"].includes(activeStage.ctaLink) ? activeStage.ctaLink : "/about")}>
                  <Button variant="ghost" className="border border-navy-200 text-navy-700 hover:bg-navy-100 gap-1.5 text-xs font-semibold">
                    <span>Explore Details</span>
                    <ExternalLink size={13} />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Media Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-md aspect-[4/3] bg-navy-100">
                {activeStage.image ? (
                  <img
                    src={activeStage.image}
                    alt={activeStage.title}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-navy-400 bg-navy-100">
                    <IconComponent size={44} />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
