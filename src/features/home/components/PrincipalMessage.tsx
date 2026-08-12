"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Quote } from "lucide-react"
import { getValidImageUrl } from "@/lib/utils"

interface PrincipalMessageProps {
  name: string
  title: string
  message: string
  image: string
}

const DEFAULT_PRINCIPAL_IMAGE = "https://picsum.photos/seed/principal/500/620.jpg"

export function PrincipalMessage({ name, title, message, image }: PrincipalMessageProps) {
  const validSrc = getValidImageUrl(image, DEFAULT_PRINCIPAL_IMAGE)

  return (
    <div className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Portrait */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative">
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl bg-gold-500/20" />
              <Image
                src={validSrc}
                alt={name || "Principal"}
                width={500}
                height={620}
                className="relative rounded-2xl w-full h-[480px] object-cover shadow-xl"
              />
              <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-4 text-center">
                <p className="font-display font-bold text-navy-600">{name}</p>
                <p className="text-xs text-navy-400">{title}</p>
              </div>
            </div>
          </motion.div>

          {/* Message */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-gold-600 font-semibold text-sm tracking-widest uppercase">
              Principal's Message
            </span>
            <h2 className="font-display text-3xl font-bold text-navy-600 mt-2 mb-6">
              Nurturing Minds, Building Character
            </h2>
            <div className="space-y-4 text-navy-500 leading-relaxed">
              {/* Split message by paragraphs */}
=             {message.split("\n").filter(Boolean).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex items-start gap-3 text-gold-500">
              <Quote size={20} className="flex-shrink-0 mt-1 rotate-180" />
              <p className="font-display italic text-navy-600 text-lg">
                "Education is not the filling of a pail, but the lighting of a fire." — W.B. Yeats
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}