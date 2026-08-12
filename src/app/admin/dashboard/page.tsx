"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Inbox, Bell, Image, FolderOpen, Users, CalendarCheck } from "lucide-react"
import { DashboardStats } from "@/features/admin/components/DashboardStats"
import { RecentInquiries } from "@/features/admin/components/RecentInquiries"
import { QuickActions } from "@/features/admin/components/QuickActions"
import { api } from "@/lib/api"
import type { Inquiry, Notice } from "@/types"
import { motion } from "framer-motion"

interface DashboardData {
  counts: Record<string, number>
  recentInquiries: Inquiry[]
  latestNotices: Notice[]
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    api.dashboard
      .getStats()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const handleUpdateStatus = async (
    id: string,
    status: "NEW" | "CONTACTED" | "CLOSED"
  ) => {
    await api.inquiries.updateStatus(id, status)
    // Refresh data after update
    const fresh = await api.dashboard.getStats()
    setData(fresh)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!data) {
    return (
      <div className="text-center py-20 text-navy-400">
        Failed to load dashboard data.
      </div>
    )
  }

  const stats = [
    {
      label: "Total Inquiries",
      value: data.counts.inquiries || 0,
      icon: Inbox,
      color: "gold" as const,
      change: "+12%",
      changeType: "positive" as const,
    },
    {
      label: "Active Notices",
      value: data.counts.notices || 0,
      icon: Bell,
      color: "navy" as const,
    },
    {
      label: "Gallery Albums",
      value: data.counts.albums || 0,
      icon: Image,
      color: "blue" as const,
    },
    {
      label: "Media Assets",
      value: data.counts.media || 0,
      icon: FolderOpen,
      color: "purple" as const,
      change: "+3",
      changeType: "positive" as const,
    },
    {
      label: "Upcoming Events",
      value: data.counts.events || 0,
      icon: CalendarCheck,
      color: "green" as const,
    },
  ]

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display text-2xl font-bold text-navy-600 mb-2">
          Dashboard
        </h1>
        <p className="text-sm text-navy-400 mb-8">
          Overview of your website activity and content.
        </p>
      </motion.div>

      <DashboardStats stats={stats} />

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <RecentInquiries
          inquiries={data.recentInquiries}
          onViewAll={() => router.push("/admin/inquiries")}
          onUpdateStatus={handleUpdateStatus}
        />

        <QuickActions />
      </div>

      {/* Latest notices preview */}
      {data.latestNotices.length > 0 && (
        <div className="mt-6 p-6 rounded-xl bg-white border border-navy-100 shadow-sm">
          <h2 className="font-display font-bold text-lg text-navy-600 mb-4">
            Latest Notices
          </h2>
          <div className="space-y-3">
            {data.latestNotices.map((notice) => (
              <div
                key={notice.id}
                className="flex items-center justify-between p-3 rounded-lg bg-navy-50/40 border border-navy-100/50"
              >
                <div>
                  <p className="text-sm font-medium text-navy-600">
                    {notice.title}
                  </p>
                  <p className="text-xs text-navy-400 mt-0.5">
                    {notice.category} ·{" "}
                    {new Date(notice.publishedAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                {notice.isPinned && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-gold-500/15 text-gold-700">
                    Pinned
                  </span>
                )}
              </div>
            ))}
          </div>
          <button
            onClick={() => router.push("/admin/notices")}
            className="mt-4 text-xs font-semibold text-gold-600 hover:text-gold-700 transition-colors"
          >
            Manage Notices →
          </button>
        </div>
      )}
    </div>
  )
}