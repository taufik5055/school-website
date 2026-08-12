"use client"

import { motion } from "framer-motion"

interface GalleryFilterProps {
  categories: string[]
  activeCategory: string
  onFilter: (category: string) => void
}

export function GalleryFilter({
  categories,
  activeCategory,
  onFilter,
}: GalleryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-10 justify-center">
      {categories.map((cat, i) => {
        const isActive = cat === activeCategory

        return (
          <motion.button
            key={cat}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            onClick={() => onFilter(cat)}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
              isActive
                ? "bg-navy-600 text-white shadow-lg shadow-navy-600/25"
                : "bg-navy-50 text-navy-600 hover:bg-navy-100 border border-navy-100"
            }`}
          >
            {cat}
          </motion.button>
        )
      })}
    </div>
  )
}