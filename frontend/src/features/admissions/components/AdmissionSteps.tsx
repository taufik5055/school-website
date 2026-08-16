"use client"

import { motion } from "framer-motion"
import { CalendarCheck, FileText, ClipboardCheck } from "lucide-react"
import type { AdmissionStep, RequiredDocument, AdmissionDate } from "@/types"

interface AdmissionStepsProps {
  steps: AdmissionStep[]
  requiredDocuments: RequiredDocument[]
  admissionDates: AdmissionDate[]
  processTitle?: string
  documentsTitle?: string
  datesTitle?: string
}

export function AdmissionSteps({
  steps,
  requiredDocuments,
  admissionDates,
  processTitle = "How to Apply",
  documentsTitle = "Required Documents",
  datesTitle = "Key Dates",
}: AdmissionStepsProps) {
  return (
    <div className="space-y-10">
      {/* Steps */}
      <div>
        <span className="text-gold-600 font-semibold text-sm tracking-widest uppercase">
          Admission Process
        </span>
        <h2 className="font-display text-3xl font-bold text-navy-600 mt-2 mb-8">
          {processTitle}
        </h2>
        <div className="space-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.45 }}
              className="flex gap-5"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                  i % 2 === 0
                    ? "bg-navy-600 shadow-navy-600/20"
                    : "bg-gold-500 shadow-gold-500/20"
                }`}
              >
                <span
                  className={`font-display font-bold text-lg ${
                    i % 2 === 0 ? "text-gold-500" : "text-navy-600"
                  }`}
                >
                  {i + 1}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-navy-600 mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-navy-400 leading-relaxed">
                  {step.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Required Documents */}
      {requiredDocuments.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="font-display font-bold text-lg text-navy-600 mb-4 flex items-center gap-2">
            <FileText className="text-gold-500" size={18} />
            {documentsTitle}
          </h3>
          <div className="grid sm:grid-cols-2 gap-2">
            {requiredDocuments.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-navy-50/50 border border-navy-100/60 text-sm text-navy-600"
              >
                <ClipboardCheck className="text-gold-500 flex-shrink-0" size={14} />
                {doc.title}
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Key Dates */}
      {admissionDates.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="font-display font-bold text-lg text-navy-600 mb-4 flex items-center gap-2">
            <CalendarCheck className="text-gold-500" size={18} />
            {datesTitle}
          </h3>
          <div className="space-y-2">
            {admissionDates.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between px-4 py-3 rounded-lg bg-navy-50/50 border border-navy-100/60"
              >
                <span className="text-sm font-medium text-navy-600">
                  {item.title}
                </span>
                <span className="text-sm font-semibold text-gold-600">
                  {item.date}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-5 rounded-xl bg-gold-50 border border-gold-200"
      >
        <p className="text-sm text-gold-800 font-medium">
          <i className="fa-solid fa-calendar-check mr-2" />
          Admissions for 2025-26 are <strong>now open</strong> for all
          grades. Deadline: March 31, 2025.
        </p>
      </motion.div>
    </div>
  )
}