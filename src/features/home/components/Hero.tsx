"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, ArrowRight, Trophy } from "lucide-react"
import { Button } from "@/components/ui/Button"
import Link from "next/link"
import Image from "next/image"

import { getValidImageUrl } from "@/lib/utils"
import { cloudinaryLoader } from "@/lib/cloudinary"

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
    <div className="relative overflow-hidden bg-gradient-to-br from-navy-50 via-white to-gold-50/30 pt-[88px] sm:pt-[96px] lg:pt-[100px] pb-8 sm:pb-10 lg:pb-12">
      <div className="absolute w-[500px] h-[500px] rounded-full bg-navy-400/10 top-[-120px] right-[-100px] blur-[90px] pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-gold-400/10 bottom-[-80px] left-[-60px] blur-[90px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <motion.div initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }}>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-700 text-xs font-semibold tracking-wide uppercase mb-3 sm:mb-5">
              <Star size={12} /> Ranked #1 in the Region
            </span>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-navy-600 leading-[1.12] mb-3 sm:mb-5">{title}</h1>
            <p className="text-base sm:text-lg text-navy-400 leading-relaxed max-w-lg mb-5 sm:mb-7">{subtitle}</p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <Link href="#journey"><Button variant="primary" size="lg" className="w-full sm:w-auto">{ctaText} <ArrowRight size={14} /></Button></Link>
              <Link href="/facilities"><Button variant="secondary" size="lg" className="w-full sm:w-auto">Explore Campus</Button></Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.15 }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-navy-600/10 to-gold-500/10 rounded-3xl blur-2xl pointer-events-none" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-navy-600/15 border border-white/40 h-[320px] sm:h-[380px] lg:h-[440px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSrc}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeSrc}
                      alt="Campus Hero"
                      width={800}
                      height={440}
                      className="w-full h-full object-cover"
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      priority
                      loader={cloudinaryLoader}
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-navy-600/60 via-transparent to-transparent pointer-events-none" />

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

                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 bg-white/90 backdrop-blur-md border border-white/40 rounded-xl p-3 sm:p-4 flex items-center gap-3.5 z-20 shadow-lg">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gold-500 flex items-center justify-center flex-shrink-0"><Trophy className="text-navy-600" size={18} /></div>
                  <div className="min-w-0"><p className="font-semibold text-navy-600 text-xs sm:text-sm truncate">{statValue}</p><p className="text-[11px] sm:text-xs text-navy-400 truncate">{statLabel}</p></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}