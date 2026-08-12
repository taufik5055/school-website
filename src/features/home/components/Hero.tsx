"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, ArrowRight, Trophy } from "lucide-react"
import { Button } from "@/components/ui/Button"
import Link from "next/link"
import Image from "next/image"

import { getValidImageUrl } from "@/lib/utils"

interface HeroProps {
  title: string
  subtitle: string
  ctaText: string
  statLabel: string
  statValue: string
  heroImage?: string
  heroImages?: Array<{ id?: string; url: string; alt?: string }>
}

const DEFAULT_HERO_IMAGE = "https://picsum.photos/seed/school-hero/800/600.jpg"

export function Hero({ title, subtitle, ctaText, statLabel, statValue, heroImage, heroImages }: HeroProps) {
  // Extract and normalize image list (max 3)
  const imageList: string[] = (heroImages && heroImages.length > 0
    ? heroImages.map((img) => getValidImageUrl(img.url, DEFAULT_HERO_IMAGE))
    : [getValidImageUrl(heroImage, DEFAULT_HERO_IMAGE)]
  ).slice(0, 3)

  const [currentIndex, setCurrentIndex] = useState(0)

  // Rotate images automatically every 5 seconds if > 1 image
  useEffect(() => {
    if (imageList.length <= 1) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % imageList.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [imageList.length])

  const activeSrc = imageList[currentIndex] || DEFAULT_HERO_IMAGE

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-navy-50 via-white to-gold-50/30 min-h-[92vh] flex items-center">
      <div className="absolute w-[500px] h-[500px] rounded-full bg-navy-400/10 top-[-120px] right-[-100px] blur-[90px]" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-gold-400/10 bottom-[-80px] left-[-60px] blur-[90px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-700 text-xs font-semibold tracking-wide uppercase mb-6">
              <Star size={10} /> Ranked #1 in the Region
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-navy-600 leading-[1.1] mb-6">{title}</h1>
            <p className="text-lg text-navy-400 leading-relaxed max-w-lg mb-8">{subtitle}</p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link href="/admissions"><Button variant="primary" size="lg">{ctaText} <ArrowRight size={14} /></Button></Link>
              <Link href="/facilities"><Button variant="secondary" size="lg">Explore Campus</Button></Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-navy-600/10 to-gold-500/10 rounded-3xl blur-2xl" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-navy-600/20 border border-white/40 h-[420px] lg:h-[480px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSrc}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeSrc}
                      alt="Campus Hero"
                      width={800}
                      height={480}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-navy-600/50 via-transparent to-transparent pointer-events-none" />

                {/* Slider Dot Indicators (if > 1 image) */}
                {imageList.length > 1 && (
                  <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-navy-900/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                    {imageList.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === currentIndex ? "w-5 bg-gold-400" : "w-2 bg-white/50 hover:bg-white"
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                )}

                <div className="absolute bottom-6 left-6 right-6 glass rounded-xl p-4 flex items-center gap-4 z-20">
                  <div className="w-12 h-12 rounded-lg bg-gold-500 flex items-center justify-center flex-shrink-0"><Trophy className="text-navy-600" size={20} /></div>
                  <div><p className="font-semibold text-navy-600 text-sm">{statValue}</p><p className="text-xs text-navy-400">{statLabel}</p></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}