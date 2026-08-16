"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { FolderOpen, Images } from "lucide-react"
import { GalleryFilter } from "@/features/gallery/components/GalleryFilter"
import { Lightbox } from "@/features/gallery/components/Lightbox"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { GalleryAlbum, GalleryImage } from "@/types"
import { cloudinaryLoader } from "@/lib/cloudinary"

interface GalleryGridProps {
  albums: GalleryAlbum[]
  showFilter?: boolean
  showHeading?: boolean
}

export function GalleryGrid({
  albums,
  showFilter = true,
  showHeading = true,
}: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState("All")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  // Extract unique categories from albums
  const categories = useMemo(() => {
    const cats = albums.map((a) => a.category).filter(Boolean)
    const unique = ["All", ...Array.from(new Set(cats))]
    return unique
  }, [albums])

  // Flatten images from filtered albums
  const filteredImages = useMemo(() => {
    const filteredAlbums =
      activeCategory === "All"
        ? albums
        : albums.filter((a) => a.category === activeCategory)

    return filteredAlbums.flatMap((album) =>
      (album.images || []).map((img) => ({
        ...img,
        albumTitle: album.title,
        albumCategory: album.category,
      }))
    )
  }, [albums, activeCategory])

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => setLightboxOpen(false)

  const goNext = () =>
    setLightboxIndex((prev) =>
      prev < filteredImages.length - 1 ? prev + 1 : 0
    )

  const goPrev = () =>
    setLightboxIndex((prev) =>
      prev > 0 ? prev - 1 : filteredImages.length - 1
    )

  const handleFilter = (category: string) => {
    setActiveCategory(category)
  }

  return (
    <div className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <SectionHeading
            label="Campus Life"
            title="Gallery"
            description="Moments that define the Greenwood experience — from classrooms to competitions, from labs to the stage."
          />
        )}

        {/* Filter tabs */}
        {showFilter && categories.length > 2 && (
          <GalleryFilter
            categories={categories}
            activeCategory={activeCategory}
            onFilter={handleFilter}
          />
        )}

        {/* Album summary bar */}
        {activeCategory === "All" && albums.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10"
          >
            {albums.map((album, i) => (
              <motion.div
                key={album.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                onClick={() => handleFilter(album.category)}
                className="cursor-pointer p-4 rounded-xl bg-navy-50/50 border border-navy-100/60 hover:border-gold-300 hover:bg-gold-50/30 transition-all text-center group"
              >
                <FolderOpen
                  className="text-navy-300 group-hover:text-gold-500 transition-colors mx-auto mb-2"
                  size={20}
                />
                <p className="text-sm font-semibold text-navy-600 group-hover:text-gold-700 transition-colors">
                  {album.title}
                </p>
                <p className="text-xs text-navy-400 mt-0.5">
                  {(album._count?.images || album.images?.length || 0)} photos
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Image grid */}
        {filteredImages.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredImages.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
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
                <div className="absolute inset-0 bg-navy-600/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1">
                  <span className="text-white font-display font-bold text-lg">
                    {img.albumTitle}
                  </span>
                  {img.alt && (
                    <span className="text-navy-200 text-xs">{img.alt}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Images className="text-navy-200 mx-auto mb-3" size={40} />
            <p className="text-navy-400 text-sm">
              No images found in this category.
            </p>
          </div>
        )}

        {/* Image count */}
        {filteredImages.length > 0 && (
          <p className="text-center text-xs text-navy-400 mt-8">
            Showing {filteredImages.length} image
            {filteredImages.length !== 1 ? "s" : ""}
            {activeCategory !== "All" ? ` in "${activeCategory}"` : ""}
          </p>
        )}
      </div>

      {/* Lightbox */}
      <Lightbox
        images={filteredImages.map((img) => ({
          url: img.url,
          alt: img.alt || img.albumTitle,
        }))}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onPrev={goPrev}
        onNext={goNext}
      />
    </div>
  )
}