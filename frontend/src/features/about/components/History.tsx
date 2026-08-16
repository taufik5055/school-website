"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { SectionHeading } from "@/components/ui/SectionHeading"

interface HistoryProps {
  title: string
  text: string
  foundedYear: number
  visionTitle: string
  visionText: string
  missionTitle: string
  missionText: string
}

export function History({
  title,
  text,
  foundedYear,
  visionTitle,
  visionText,
  missionTitle,
  missionText,
}: HistoryProps) {
  return (
    <div className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* History section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-gold-600 font-semibold text-sm tracking-widest uppercase">
              Our Story
            </span>
            <h2 className="font-display text-3xl font-bold text-navy-600 mt-2 mb-6">
              {title}
            </h2>
            <div className="space-y-4 text-navy-500 leading-relaxed">
              {text.split("\n").filter(Boolean).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-white border border-navy-100 text-center hover-lift">
                <p className="font-display text-3xl font-bold text-gold-500">
                  {foundedYear}
                </p>
                <p className="text-xs text-navy-400 mt-1">Year Founded</p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-navy-100 text-center hover-lift">
                <p className="font-display text-3xl font-bold text-gold-500">15</p>
                <p className="text-xs text-navy-400 mt-1">Acre Campus</p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-navy-100 text-center hover-lift">
                <p className="font-display text-3xl font-bold text-gold-500">50+</p>
                <p className="text-xs text-navy-400 mt-1">National Toppers</p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-navy-100 text-center hover-lift">
                <p className="font-display text-3xl font-bold text-gold-500">12K+</p>
                <p className="text-xs text-navy-400 mt-1">Alumni Worldwide</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-navy-600 to-navy-700 text-white shadow-lg"
          >
            <div className="w-12 h-12 rounded-xl bg-gold-500/20 flex items-center justify-center mb-5">
              <i className="fa-solid fa-eye text-gold-400 text-lg" />
            </div>
            <h3 className="font-display font-bold text-2xl mb-4">{visionTitle}</h3>
            <p className="text-navy-200 leading-relaxed">{visionText}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 text-navy-800 shadow-lg"
          >
            <div className="w-12 h-12 rounded-xl bg-navy-800/10 flex items-center justify-center mb-5">
              <i className="fa-solid fa-bullseye text-navy-800 text-lg" />
            </div>
            <h3 className="font-display font-bold text-2xl mb-4">{missionTitle}</h3>
            <p className="text-navy-800/80 leading-relaxed">{missionText}</p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}