"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Bell, ChevronRight, Search } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Badge } from "@/components/ui/Badge"
import { formatDate } from "@/lib/utils"
import type { Notice } from "@/types"

interface LatestNoticesProps {
  notices: Notice[]
}

const categoryColors: Record<string, string> = {
  GENERAL: "bg-navy-50 text-navy-600",
  ACADEMIC: "bg-gold-50 text-gold-700",
  ADMISSION: "bg-green-50 text-green-700",
  EVENT: "bg-blue-50 text-blue-700",
  URGENT: "bg-red-50 text-red-700",
}

export function LatestNotices({ notices }: LatestNoticesProps) {
  const [search, setSearch] = useState("")

  const filtered = search
    ? notices.filter(
        (n) =>
          n.title.toLowerCase().includes(search.toLowerCase()) ||
          n.content.toLowerCase().includes(search.toLowerCase())
      )
    : notices

  return (
    <div className="py-20 lg:py-28 bg-navy-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <SectionHeading
            label="Stay Informed"
            title="Latest Notices"
            align="left"
          />
          <Link
            href="/notices"
            className="text-sm font-semibold text-gold-600 hover:text-gold-700 transition-colors flex items-center gap-1"
          >
            View All Notices <ChevronRight size={14} />
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-8 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-300" size={16} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notices..."
            className="w-full h-11 pl-11 pr-4 rounded-xl border border-navy-200 bg-white text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 focus:border-gold-500 transition shadow-sm"
          />
        </div>

        {/* Notice list */}
        <div className="space-y-4">
          {filtered.slice(0, 4).map((notice, i) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="p-5 rounded-xl bg-white border border-navy-100 shadow-sm hover:border-gold-300 transition-colors cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                {/* Date badge */}
                <div className="w-14 h-14 rounded-lg bg-navy-50 flex flex-col items-center justify-center flex-shrink-0">
                  <span className="font-display font-bold text-navy-600 text-lg leading-none">
                    {new Date(notice.publishedAt).getDate()}
                  </span>
                  <span className="text-[10px] text-navy-400 uppercase mt-0.5">
                    {new Date(notice.publishedAt).toLocaleString("en", { month: "short" })}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {notice.isPinned && <Bell className="text-gold-500 flex-shrink-0" size={12} />}
                    <h3 className="font-semibold text-navy-600 text-sm truncate">
                      {notice.title}
                    </h3>
                  </div>
                  <p className="text-sm text-navy-400 leading-relaxed line-clamp-2">
                    {notice.content}
                  </p>
                </div>

                {/* Category + pinned */}
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <Badge className={categoryColors[notice.category] || ""}>
                    {notice.category}
                  </Badge>
                  {notice.isPinned && (
                    <Badge variant="new">Pinned</Badge>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-navy-400 text-sm">
            No notices found matching your search.
          </div>
        )}
      </div>
    </div>
  )
}