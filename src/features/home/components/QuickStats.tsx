"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"

interface QuickStatsProps { students: number; faculty: number; years: number; passRate: string }

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    let current = 0
    const inc = Math.max(1, Math.floor(target / 60))
    const timer = setInterval(() => { current += inc; if (current >= target) { current = target; clearInterval(timer) }; setCount(current) }, 25)
    return () => clearInterval(timer)
  }, [inView, target])
  return <span ref={ref}>{count.toLocaleString()}+</span>
}

export function QuickStats({ students, faculty, years, passRate }: QuickStatsProps) {
  return (
    <div className="bg-navy-600 py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[{ label: "Students Enrolled", value: <AnimatedCounter target={students} /> }, { label: "Expert Faculty", value: <AnimatedCounter target={faculty} /> }, { label: "Years of Legacy", value: <AnimatedCounter target={years} /> }, { label: "Pass Rate", value: <span>{passRate}</span> }].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <p className="font-display text-4xl sm:text-5xl font-bold text-gold-500">{stat.value}</p>
              <p className="text-navy-200 text-sm mt-2 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}