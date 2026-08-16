"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ChevronRight, X, ChevronLeft } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { GalleryAlbum, GalleryImage } from "@/types"
import { cloudinaryLoader, getOptimizedCloudinaryUrl } from "@/lib/cloudinary"

interface GalleryPreviewProps {
  albums: GalleryAlbum[]
  maxItems?: number
}

export function GalleryPreview({ albums, maxItems = 6 }: GalleryPreviewProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  // Flatten all images from all albums with album context
  const allImages: (GalleryImage & { albumTitle: string })[] = albums.flatMap(
    (album) =>
      (album.images || []).map((img) => ({
        ...img,
        albumTitle: album.title,
      }))
  )

  const previewImages = allImages.slice(0, maxItems)

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => setLightboxOpen(false)

  const goNext = () =>
    setLightboxIndex((prev) =>
      prev < previewImages.length - 1 ? prev + 1 : 0
    )

  const goPrev = () =>
    setLightboxIndex((prev) =>
      prev > 0 ? prev - 1 : previewImages.length - 1
    )

  if (previewImages.length === 0) return null

  return (
    <div className="py-20 lg:py-28 bg-gradient-to-b from-white to-navy-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <SectionHeading
            label="Campus Life"
            title="Gallery"
            align="left"
          />
          <Link
            href="/gallery"
            className="text-sm font-semibold text-gold-600 hover:text-gold-700 transition-colors flex items-center gap-1"
          >
            View Full Gallery <ChevronRight size={14} />
          </Link>
        </div>

        {/* Image grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {previewImages.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="rounded-2xl overflow-hidden relative group cursor-pointer"
              onClick={() => openLightbox(i)}
            >
              <Image
                src={img.url}
                alt={img.alt || img.albumTitle}
                width={600}
                height={400}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                loader={cloudinaryLoader}
              />
              <div className="absolute inset-0 bg-navy-600/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">
                  {img.albumTitle}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && previewImages[lightboxIndex] && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-navy-900/80 backdrop-blur-sm"
              onClick={closeLightbox}
            />

            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition"
              aria-label="Close lightbox"
            >
              <X size={18} />
            </button>

            {/* Prev */}
            <button
              onClick={goPrev}
              className="absolute left-4 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition"
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Image */}
            <motion.img
              key={lightboxIndex}
              src={getOptimizedCloudinaryUrl(previewImages[lightboxIndex].url, 1400)}
              alt={previewImages[lightboxIndex].alt || ""}
              className="relative z-10 max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
            />

            {/* Next */}
            <button
              onClick={goNext}
              className="absolute right-4 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition"
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white text-sm font-medium">
              {lightboxIndex + 1} / {previewImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}