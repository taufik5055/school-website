"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Quote } from "lucide-react"
import { getValidImageUrl } from "@/lib/utils"
import { cloudinaryLoader } from "@/lib/cloudinary"

interface PrincipalMessageProps {
  name: string
  title: string
  message: string
  image: string
}

const DEFAULT_PRINCIPAL_IMAGE = "https://picsum.photos/seed/principal/500/620.jpg"

export function PrincipalMessage({ name, title, message, image }: PrincipalMessageProps) {
  const validSrc = getValidImageUrl(image, DEFAULT_PRINCIPAL_IMAGE)

  // Extract concise lead paragraph for high-impact compact section
  const firstParagraph = message.split("\n").filter(Boolean)[0] || message

  return (
    <div className="py-10 sm:py-12 lg:py-14 bg-white border-b border-navy-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy-50/50 rounded-3xl border border-navy-100 p-5 sm:p-8 lg:p-10 shadow-sm grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Portrait */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative max-w-xs mx-auto">
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl bg-gold-500/20" />
              <div className="relative rounded-2xl overflow-hidden shadow-md aspect-[4/5] bg-navy-100">
                <Image
                  src={validSrc}
                  alt={name || "Principal"}
                  width={400}
                  height={500}
                  className="w-full h-full object-cover"
                  sizes="(max-width: 1023px) 100vw, 33vw"
                  loader={cloudinaryLoader}
                />
              </div>
            </div>
          </motion.div>

          {/* Message */}
          <motion.div
            className="lg:col-span-8 space-y-3.5"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-gold-600 font-semibold text-xs tracking-widest uppercase">
              Leadership Spotlight
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-800">
              Nurturing Minds, Building Character
            </h2>
            <div className="relative pl-4 border-l-2 border-gold-500 py-0.5">
              <p className="text-navy-600 text-sm sm:text-base leading-relaxed italic">
                "{firstParagraph}"
              </p>
            </div>

            <div className="pt-1 flex items-center gap-3">
              <Quote size={18} className="text-gold-500 flex-shrink-0 rotate-180" />
              <div>
                <p className="font-display font-bold text-navy-800 text-sm sm:text-base">{name}</p>
                <p className="text-xs text-navy-400 font-medium">{title}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}