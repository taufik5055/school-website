"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import {
  FlaskConical,
  Calculator,
  BookOpen,
  Globe2,
  Palette,
  Dumbbell,
  MonitorSmartphone,
  Music,
} from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { Department } from "@/types"
import { cloudinaryLoader } from "@/lib/cloudinary"

interface DepartmentsProps {
  departments: Department[]
}

const deptColors = [
  { bg: "bg-navy-600", icon: "text-gold-500", ring: "ring-navy-600/20" },
  { bg: "bg-gold-500", icon: "text-navy-800", ring: "ring-gold-500/20" },
  { bg: "bg-navy-500", icon: "text-gold-400", ring: "ring-navy-500/20" },
  { bg: "bg-gold-600", icon: "text-navy-800", ring: "ring-gold-600/20" },
]

export function Departments({ departments }: DepartmentsProps) {
  if (departments.length === 0) return null

  return (
    <div className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Leadership"
          title="Department Heads"
          description="Experienced educators leading each department with expertise and vision."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept, i) => {
            const color = deptColors[i % deptColors.length]

            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="hover-lift rounded-2xl bg-white border border-navy-100/60 shadow-sm overflow-hidden text-center"
              >
                {/* Head photo */}
                <div className="relative h-48 overflow-hidden bg-navy-100">
                  {dept.headImage ? (
                    <Image
                      src={dept.headImage}
                      alt={dept.headName}
                      width={300}
                      height={300}
                      className="w-full h-full object-cover"
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                      loader={cloudinaryLoader}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div
                        className={`w-20 h-20 rounded-full ${color.bg} flex items-center justify-center`}
                      >
                        <span className="font-display font-bold text-2xl text-white">
                          {dept.headName.charAt(0)}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-600/40 via-transparent to-transparent" />
               *              </div>

                <div className="p-5">
                  <h3 className="font-display font-bold text-base text-navy-600 mb-1">
                    {dept.headName}
                  </h3>
                  <p className="text-sm text-gold-600 font-medium">
                    HOD, {dept.title}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}