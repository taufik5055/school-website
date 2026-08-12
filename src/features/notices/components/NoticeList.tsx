"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Bell,
  Pin,
  Download,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  GraduationCap,
  CalendarCheck,
  Info,
  MapPin,
} from "lucide-react"
import { NoticeSearch } from "@/features/notices/components/NoticeSearch"
import { Badge } from "@/components/ui/Badge"
import type { Notice, Event } from "@/types"

interface NoticeListProps {
  notices: Notice[]
  events?: Event[]
}

type CombinedItem =
  | { type: "notice"; data: Notice; timestamp: number }
  | { type: "event"; data: Event; timestamp: number }

const categoryConfig: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string; size?: number }>
    color: string
    badgeClass: string
  }
> = {
  URGENT: {
    icon: AlertTriangle,
    color: "text-red-500",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
  },
  ACADEMIC: {
    icon: GraduationCap,
    color: "text-blue-500",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
  },
  ADMISSION: {
    icon: Info,
    color: "text-green-500",
    badgeClass: "bg-green-50 text-green-700 border-green-200",
  },
  EVENT: {
    icon: CalendarCheck,
    color: "text-purple-500",
    badgeClass: "bg-purple-50 text-purple-700 border-purple-200",
  },
  GENERAL: {
    icon: Bell,
    color: "text-navy-400",
    badgeClass: "bg-navy-50 text-navy-600 border-navy-200",
  },
}

export function NoticeList({ notices, events = [] }: NoticeListProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [expandedId, setExpandedId] = useState<string | null>(null)

  // Categories list including "Events"
  const categories = useMemo(() => {
    const cats = notices.map((n) => n.category).filter(Boolean)
    const set = new Set(cats)
    set.add("EVENT")
    return ["All", "Events", ...Array.from(set)]
  }, [notices])

  // Combine notices and events
  const combinedItems = useMemo(() => {
    const noticeItems: CombinedItem[] = notices.map((n) => ({
      type: "notice",
      data: n,
      timestamp: new Date(n.publishedAt).getTime(),
    }))

    const eventItems: CombinedItem[] = events.map((e) => ({
      type: "event",
      data: e,
      timestamp: new Date(e.date).getTime(),
    }))

    return [...noticeItems, ...eventItems]
  }, [notices, events])

  // Filter and sort
  const filteredItems = useMemo(() => {
    let result = [...combinedItems]

    // Category filter
    if (activeCategory !== "All") {
      if (activeCategory === "Events") {
        result = result.filter(
          (item) => item.type === "event" || (item.type === "notice" && item.data.category === "EVENT")
        )
      } else {
        result = result.filter(
          (item) => item.type === "notice" && item.data.category === activeCategory
        )
      }
    }

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter((item) => {
        if (item.type === "notice") {
          return (
            item.data.title.toLowerCase().includes(q) ||
            item.data.content.toLowerCase().includes(q)
          )
        } else {
          return (
            item.data.title.toLowerCase().includes(q) ||
            item.data.description.toLowerCase().includes(q) ||
            (item.data.venue && item.data.venue.toLowerCase().includes(q))
          )
        }
      })
    }

    // Sort: pinned notices first, then by date descending
    result.sort((a, b) => {
      const aPinned = a.type === "notice" && a.data.isPinned
      const bPinned = b.type === "notice" && b.data.isPinned
      if (aPinned && !bPinned) return -1
      if (!aPinned && bPinned) return 1
      return b.timestamp - a.timestamp
    })

    return result
  }, [combinedItems, activeCategory, searchQuery])

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className="py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search + filters */}
        <NoticeSearch
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={activeCategory}
          categories={categories}
          onCategoryChange={setActiveCategory}
        />

        {/* Results count */}
        <p className="text-xs text-navy-400 mb-6">
          {filteredItems.length} item{filteredItems.length !== 1 ? "s" : ""}
          {activeCategory !== "All" ? ` in "${activeCategory}"` : ""}
          {searchQuery ? ` matching "${searchQuery}"` : ""}
        </p>

        {/* Item list */}
        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            <div className="space-y-4">
              {filteredItems.map((item, i) => {
                if (item.type === "event") {
                  const event = item.data
                  const dateObj = new Date(event.date)

                  return (
                    <motion.article
                      key={`event-${event.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: i * 0.05, duration: 0.35 }}
                      className="rounded-xl bg-white border border-navy-100 hover:border-gold-300 shadow-sm overflow-hidden p-5 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        {/* Date block */}
                        <div className="w-14 h-14 rounded-lg bg-gold-50 border border-gold-200 flex flex-col items-center justify-center flex-shrink-0">
                          <span className="font-display font-bold text-navy-600 text-lg leading-none">
                            {isNaN(dateObj.getDate()) ? "1" : dateObj.getDate()}
                          </span>
                          <span className="text-[10px] text-navy-400 uppercase mt-0.5">
                            {isNaN(dateObj.getTime()) ? "EVT" : dateObj.toLocaleString("en", { month: "short" })}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                            <CalendarCheck className="text-gold-500 flex-shrink-0" size={14} />
                            <h3 className="font-semibold text-navy-600 text-sm truncate">
                              {event.title}
                            </h3>
                          </div>

                          <p className="text-sm text-navy-400 leading-relaxed mb-2">
                            {event.description}
                          </p>

                          {event.venue && (
                            <div className="flex items-center gap-1.5 text-xs text-navy-500 font-medium">
                              <MapPin size={12} className="text-gold-600 flex-shrink-0" />
                              <span>{event.venue}</span>
                            </div>
                          )}

                          {event.image && (
                            <div className="mt-3 rounded-lg overflow-hidden h-40 max-w-md border border-navy-100">
                              <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                            </div>
                          )}
                        </div>

                        {/* Category Badge */}
                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                          <Badge className="bg-purple-50 text-purple-700 border-purple-200 border">
                            <CalendarCheck size={10} className="mr-1" />
                            EVENT
                          </Badge>
                        </div>
                      </div>
                    </motion.article>
                  )
                }

                const notice = item.data
                const config = categoryConfig[notice.category] || categoryConfig.GENERAL
                const CategoryIcon = config.icon
                const isExpanded = expandedId === notice.id
                const dateObj = new Date(notice.publishedAt)

                return (
                  <motion.article
                    key={`notice-${notice.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: i * 0.05, duration: 0.35 }}
                    className={`rounded-xl bg-white border shadow-sm overflow-hidden transition-colors ${
                      notice.isPinned
                        ? "border-gold-300 hover:border-gold-400"
                        : notice.category === "URGENT"
                        ? "border-red-200 hover:border-red-300"
                        : "border-navy-100 hover:border-gold-300"
                    }`}
                  >
                    <div
                      className="p-5 cursor-pointer"
                      onClick={() => toggleExpand(notice.id)}
                    >
                      <div className="flex items-start gap-4">
                        {/* Date block */}
                        <div
                          className={`w-14 h-14 rounded-lg flex flex-col items-center justify-center flex-shrink-0 ${
                            notice.isPinned
                              ? "bg-gold-50 border border-gold-200"
                              : "bg-navy-50"
                          }`}
                        >
                          <span className="font-display font-bold text-navy-600 text-lg leading-none">
                            {isNaN(dateObj.getDate()) ? "1" : dateObj.getDate()}
                          </span>
                          <span className="text-[10px] text-navy-400 uppercase mt-0.5">
                            {isNaN(dateObj.getTime()) ? "NOT" : dateObj.toLocaleString("en", { month: "short" })}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                            {notice.isPinned && (
                              <Pin className="text-gold-500 flex-shrink-0" size={12} />
                            )}
                            <h3 className="font-semibold text-navy-600 text-sm truncate">
                              {notice.title}
                            </h3>
                          </div>

                          {/* Preview text */}
                          <p className="text-sm text-navy-400 leading-relaxed">
                            {isExpanded
                              ? notice.content
                              : notice.content.length > 150
                              ? notice.content.slice(0, 150) + "..."
                              : notice.content}
                          </p>

                          {/* Expand indicator */}
                          {notice.content.length > 150 && (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-gold-600 mt-2">
                              {isExpanded ? (
                                <>
                                  <ChevronUp size={12} /> Show less
                                </>
                              ) : (
                                <>
                                  <ChevronDown size={12} /> Read more
                                </>
                              )}
                            </span>
                          )}
                        </div>

                        {/* Right side: category + attachment */}
                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                          <Badge
                            className={`${config.badgeClass} border`}
                          >
                            <CategoryIcon size={10} className="mr-1" />
                            {notice.category}
                          </Badge>
                          {notice.attachment && (
                            <a
                              href={notice.attachment}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="text-navy-400 hover:text-gold-600 transition-colors"
                              aria-label="Download attachment"
                            >
                              <Download size={14} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Expanded full content */}
                    <AnimatePresence>
                      {isExpanded && notice.content.length > 150 && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-2 border-t border-navy-100/50">
                            <p className="text-sm text-navy-500 leading-relaxed">
                              {notice.content}
                            </p>
                            <p className="text-xs text-navy-300 mt-3">
                              Published{" "}
                              {isNaN(dateObj.getTime())
                                ? ""
                                : dateObj.toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                  })}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                )
              })}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Bell className="text-navy-200 mx-auto mb-3" size={40} />
              <p className="text-navy-400 text-sm">
                No items found matching your filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("")
                  setActiveCategory("All")
                }}
                className="mt-4 text-sm font-medium text-gold-600 hover:text-gold-700 transition-colors"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}