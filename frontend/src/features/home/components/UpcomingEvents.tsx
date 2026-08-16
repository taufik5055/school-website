"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Calendar, MapPin, ChevronRight } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { formatDate } from "@/lib/utils"
import type { Event } from "@/types"

interface UpcomingEventsProps {
  events: Event[]
}

export function UpcomingEvents({ events }: UpcomingEventsProps) {
  if (events.length === 0) return null

  return (
    <div className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <SectionHeading
            label="What's Happening"
            title="Upcoming Events"
            align="left"
          />
          <Link
            href="/notices"
            className="text-sm font-semibold text-gold-600 hover:text-gold-700 transition-colors flex items-center gap-1"
          >
            Full Calendar <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.slice(0, 3).map((event, i) => {
            const eventDate = new Date(event.date)
            const isPast = eventDate.getTime() < Date.now()

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="hover-lift rounded-2xl bg-white border border-navy-100/60 shadow-sm overflow-hidden"
              >
                {/* Image */}
                {event.image && (
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-600/30 to-transparent" />
                  </div>
                )}

                <div className="p-5 flex gap-4">
                  {/* Date block */}
                  <div
                    className={`flex-shrink-0 w-16 h-16 rounded-xl flex flex-col items-center justify-center ${
                      isPast ? "bg-navy-100" : "bg-gold-500"
                    }`}
                  >
                    <span
                      className={`font-display font-bold text-xl leading-none ${
                        isPast ? "text-navy-400" : "text-navy-800"
                      }`}
                    >
                      {eventDate.getDate()}
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wide mt-0.5 ${
                        isPast ? "text-navy-400" : "text-navy-700"
                      }`}
                    >
                      {eventDate.toLocaleString("en", { month: "short" })}
                    </span>
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="font-display font-bold text-base text-navy-600 mb-1 line-clamp-1">
                      {event.title}
                    </h3>
                    <p className="text-sm text-navy-400 leading-relaxed line-clamp-2 mb-2">
                      {event.description}
                    </p>
                    {event.venue && (
                      <span className="text-xs font-medium text-gold-600 flex items-center gap-1">
                        <MapPin size={10} /> {event.venue}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}