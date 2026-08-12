"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mail, Phone, Clock, ChevronDown, ChevronUp, Eye } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { formatDate } from "@/lib/utils"
import type { Inquiry } from "@/types"

interface RecentInquiriesProps {
  inquiries: Inquiry[]
  onViewAll?: () => void
  onUpdateStatus?: (id: string, status: "NEW" | "CONTACTED" | "CLOSED") => void
}

const statusConfig: Record<string, { label: string; badge: string; nextLabel: string; nextValue: "CONTACTED" | "CLOSED" }> = {
  NEW: { label: "New", badge: "bg-gold-500/15 text-gold-700 border-gold-200", nextLabel: "Mark Contacted", nextValue: "CONTACTED" },
  CONTACTED: { label: "Contacted", badge: "bg-blue-50 text-blue-700 border-blue-200", nextLabel: "Mark Closed", nextValue: "CLOSED" },
  CLOSED: { label: "Closed", badge: "bg-green-50 text-green-700 border-green-200", nextLabel: "", nextValue: "CLOSED" },
}

export function RecentInquiries({
  inquiries,
  onViewAll,
  onUpdateStatus,
}: RecentInquiriesProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const handleStatusUpdate = async (id: string, status: "NEW" | "CONTACTED" | "CLOSED") => {
    if (!onUpdateStatus) return
    setUpdatingId(id)
    try {
      await onUpdateStatus(id, status)
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display font-bold text-lg text-navy-600">
          Recent Inquiries
        </h2>
        {onViewAll && (
          <button
            onClick={onViewAll}
            className="text-xs font-semibold text-gold-600 hover:text-gold-700 transition-colors"
          >
            View All
          </button>
        )}
      </div>

      {inquiries.length === 0 ? (
        <div className="text-center py-8">
          <Mail className="text-navy-200 mx-auto mb-2" size={28} />
          <p className="text-sm text-navy-400">No inquiries yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {inquiries.map((inq, i) => {
              const config = statusConfig[inq.status] || statusConfig.NEW
              const isExpanded = expandedId === inq.id

              return (
                <motion.div
                  key={inq.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="rounded-lg bg-navy-50/40 border border-navy-100/50 overflow-hidden"
                >
                  {/* Summary row */}
                  <div
                    className="p-4 cursor-pointer hover:bg-navy-50/70 transition-colors"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : inq.id)
                    }
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-sm font-medium text-navy-600 truncate">
                            {inq.name}
                          </p>
                          <Badge className={config.badge + " border"}>
                            {config.label}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-navy-400">
                          <span className="flex items-center gap-1">
                            <Mail size={10} /> {inq.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={10} />{" "}
                            {new Date(inq.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                            })}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {isExpanded ? (
                          <ChevronUp size={14} className="text-navy-400" />
                        ) : (
                          <ChevronDown size={14} className="text-navy-400" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expanded detail */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{
                          duration: 0.25,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 border-t border-navy-100/40 pt-3 space-y-3">
                          <div className="grid sm:grid-cols-2 gap-2 text-xs text-navy-500">
                            {inq.phone && (
                              <span className="flex items-center gap-1.5">
                                <Phone size={10} className="text-navy-300" />
                                {inq.phone}
                              </span>
                            )}
                            {inq.classInterested && (
                              <span>
                                Class:{" "}
                                <span className="font-medium">
                                  {inq.classInterested}
                                </span>
                              </span>
                            )}
                            {inq.parentName && (
                              <span>
                                Parent:{" "}
                                <span className="font-medium">
                                  {inq.parentName}
                                </span>
                              </span>
                            )}
                            {inq.studentName && (
                              <span>
                                Student:{" "}
                                <span className="font-medium">
                                  {inq.studentName}
                                </span>
                              </span>
                            )}
                          </div>
                          {inq.message && (
                            <p className="text-xs text-navy-500 leading-relaxed bg-white rounded-lg p-3 border border-navy-100/50">
                              {inq.message}
                            </p>
                          )}
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[10px] text-navy-300">
                              Source: {inq.source} ·{" "}
                              {new Date(inq.createdAt).toLocaleString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                            {config.nextLabel && onUpdateStatus && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleStatusUpdate(
                                    inq.id,
                                    config.nextValue
                                  )
                                }}
                                disabled={updatingId === inq.id}
                                className="text-gold-600 hover:text-gold-700"
                              >
                                {updatingId === inq.id
                                  ? "Updating..."
                                  : config.nextLabel}
                              </Button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}