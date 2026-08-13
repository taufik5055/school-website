"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary"

interface AboutHeroProps {
  title: string
  subtitle?: string
  image: string
}

const FALLBACK_HERO_IMAGE = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80"

export function AboutHero({ title, subtitle, image }: AboutHeroProps) {
  const [imgSrc, setImgSrc] = useState(image || FALLBACK_HERO_IMAGE)

  useEffect(() => {
    setImgSrc(image || FALLBACK_HERO_IMAGE)
  }, [image])

  return (
    <div className="relative h-[340px] overflow-hidden bg-navy-800">
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={getOptimizedCloudinaryUrl(imgSrc, 1600)}
          alt={title}
          className="w-full h-full object-cover"
          onError={() => setImgSrc(FALLBACK_HERO_IMAGE)}
        />
      </motion.div>
      <div className="absolute inset-0 bg-navy-600/70" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
      >
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="text-navy-200 text-lg mt-3 max-w-xl">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  )
}