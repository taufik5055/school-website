"use client"

import { motion } from "framer-motion"
import { IndianRupee, Info } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import type { FeeStructure } from "@/types"

interface FeeInfoProps {
  feeStructures: FeeStructure[]
  eligibilityText?: string
  feeTitle?: string
}

export function FeeInfo({
  feeStructures,
  eligibilityText,
  feeTitle = "Fee Structure",
}: FeeInfoProps) {
  if (feeStructures.length === 0 && !eligibilityText) return null

  return (
    <div className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Eligibility */}
          {eligibilityText && (
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="p-6 rounded-2xl bg-navy-600 text-white shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center mb-4">
                  <Info className="text-gold-400" size={18} />
                </div>
                <h3 className="font-display font-bold text-lg mb-3">
                  Eligibility Criteria
                </h3>
                <p className="text-sm text-navy-200 leading-relaxed">
                  {eligibilityText}
                </p>
              </div>
            </motion.div>
          )}

          {/* Fee table */}
          {feeStructures.length > 0 && (
            <motion.div
              className={eligibilityText ? "lg:col-span-3" : "lg:col-span-5 max-w-3xl mx-auto w-full"}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="font-display font-bold text-xl text-navy-600 mb-6 flex items-center gap-2">
                <IndianRupee className="text-gold-500" size={20} />
                {feeTitle}
              </h3>

              <div className="rounded-xl border border-navy-100 overflow-hidden shadow-sm">
                <table className="w-full">
                  <thead>
                    <tr className="bg-navy-600 text-white">
                      <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider">
                        Grade
                      </th>
                      <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider">
                        Annual Fee
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {feeStructures.map((fee, i) => (
                      <tr
                        key={fee.id}
                        className={`${
                          i % 2 === 0 ? "bg-white" : "bg-navy-50/30"
                        } border-t border-navy-100`}
                      >
                        <td className="px-6 py-4 text-sm font-medium text-navy-600">
                          {fee.grade}
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-navy-600 text-right">
                          {fee.annualFee}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-navy-400 mt-3 leading-relaxed">
                * Fees are subject to annual revision. Transport and hostel fees
                are additional. Sibling discounts available.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}