"use client"

import { motion } from "framer-motion"
import { Inbox, Bell, Image, FolderOpen, Users, CalendarCheck } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface StatItem {
  label: string
  value: number | string
  icon: LucideIcon
  change?: string
  changeType?: "positive" | "negative" | "neutral"
  color: "navy" | "gold" | "green" | "blue" | "red" | "purple"
}

interface DashboardStatsProps {
  stats: StatItem[]
}

const colorConfig = {
  navy: { bg: "bg-navy-600/10", icon: "text-navy-600", ring: "ring-navy-600/20" },
  gold: { bg: "bg-gold-500/10", icon: "text-gold-600", ring: "ring-gold-500/20" },
  green: { bg: "bg-green-500/10", icon: "text-green-600", ring: "ring-green-500/20" },
  blue: { bg: "bg-blue-500/10", icon: "text-blue-600", ring: "ring-blue-500/20" },
  red: { bg: "bg-red-500/10", icon: "text-red-600", ring: "ring-red-500/20" },
  purple: { bg: "bg-purple-500/10", icon: "text-purple-600", ring: "ring-purple-500/20" },
}

const changeColors = {
  positive: "text-green-600 bg-green-50",
  negative: "text-red-600 bg-red-50",
  neutral: "text-navy-400 bg-navy-50",
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {stats.map((stat, i) => {
        const colors = colorConfig[stat.color]
        const Icon = stat.icon

        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="p-5 rounded-xl bg-white border border-navy-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={colors.icon} size={20} />
              </div>
              {stat.change && (
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    changeColors[stat.changeType || "neutral"]
                  }`}
                >
                  {stat.change}
                </span>
              )}
            </div>
            <div className="mt-4">
              <p className="text-2xl font-display font-bold text-navy-600">
                {typeof stat.value === "number"
                  ? stat.value.toLocaleString()
                  : stat.value}
              </p>
              <p className="text-xs text-navy-400 mt-1">{stat.label}</p>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}