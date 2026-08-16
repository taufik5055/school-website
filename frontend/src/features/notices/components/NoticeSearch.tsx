"use client"

import { Search, SlidersHorizontal, X } from "lucide-react"
import { Button } from "@/components/ui/Button"

interface NoticeSearchProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  activeCategory: string
  categories: string[]
  onCategoryChange: (category: string) => void
}

export function NoticeSearch({
  searchQuery,
  onSearchChange,
  activeCategory,
  categories,
  onCategoryChange,
}: NoticeSearchProps) {
  const hasActiveFilter = activeCategory !== "All" || searchQuery.length > 0

  const clearFilters = () => {
    onSearchChange("")
    onCategoryChange("All")
  }

  return (
    <div className="space-y-4 mb-8">
      {/* Search input */}
      <div className="relative max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-300" size={16} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search notices by title or content..."
          className="w-full h-12 pl-11 pr-4 rounded-xl border border-navy-200 bg-white text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 focus:border-gold-500 transition shadow-sm"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-navy-100 flex items-center justify-center text-navy-400 hover:bg-navy-200 transition"
            aria-label="Clear search"
          >
            <X size={12} />
          </button>
        )}
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap items-center gap-2">
        <SlidersHorizontal className="text-navy-300" size={14} />
        {categories.map((cat) => {
          const isActive = cat === activeCategory

          return (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-navy-600 text-white shadow-md shadow-navy-600/20"
                  : "bg-navy-50 text-navy-500 hover:bg-navy-100 border border-navy-100"
              }`}
            >
              {cat}
            </button>
          )
        })}

        {hasActiveFilter && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-navy-400 hover:text-navy-600"
          >
            <X size={12} /> Clear
          </Button>
        )}
      </div>
    </div>
  )
}