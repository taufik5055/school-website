"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Check, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { api } from "@/lib/api"
import type { InquiryCreate } from "@/types"

export function AdmissionForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
   setErrors({})
    setIsSubmitting(true)

    const form = e.currentTarget
    const data: InquiryCreate = {
      name: (form.studentName as HTMLInputElement).value,
      parentName: (form.parentName as HTMLInputElement).value || undefined,
      email: (form.email as HTMLInputElement).value,
      phone: (form.phone as HTMLInputElement).value,
      classInterested: (form.grade as HTMLSelectElement).value || undefined,
      message: (form.message as HTMLTextAreaElement).value || "",
    }

    try {
      await api.inquiries.create(data)
      setIsSubmitted(true)
    } catch (err) {
      setErrors({ email: err instanceof Error ? err.message : "Something went wrong. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="p-8 rounded-2xl bg-white border border-navy-100 shadow-lg">
      <h2 className="font-display text-2xl font-bold text-navy-600 mb-6">
        Admission Enquiry Form
      </h2>

      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-10"
        >
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <Check className="text-green-600" size={28} />
          </div>
          <h3 className="font-display font-bold text-xl text-navy-600 mb-2">
            Enquiry Submitted
          </h3>
          <p className="text-navy-400 text-sm">
            Thank you for your interest. Our admissions team will contact you
            within 2 working days.
          </p>
          <Button
            variant="ghost"
            className="mt-6"
            onClick={() => setIsSubmitted(false)}
          >
            Submit Another Enquiry
          </Button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <Input
              name="studentName"
              label="Student Name *"
              required
              placeholder="Full name"
            />
            <Input
              name="parentName"
              label="Parent/Guardian Name"
              placeholder="Parent's full name"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <Input
              name="email"
              type="email"
              label="Email *"
              required
              placeholder="you@email.com"
              error={errors.email}
            />
            <Input
              name="phone"
              type="tel"
              label="Phone *"
              required
              placeholder="+91 98765 43210"
            />
          </div>
                    <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">
              Grade Applying For <span className="text-red-400"> * </span>
            </label>
            <select
              name="grade"
              required
              className="w-full h-12 px-4 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 focus:border-gold-500 transition appearance-none"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 viewBox=%270 0 12 12%27%3E%3Cpath d=%27M2 4l4 4 4-4%27 fill=%27none%27 stroke=%27%236B7A8D%27 stroke-width=%271.5%27/%3E%3C/svg%3E')",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 12px center",
              }}
            >
              <option value="">Select grade</option>
              <option>Nursery</option>
              <option>LKG</option>
              <option>UKG</option>
              <option>Grade 1</option>
              <option>Grade 2</option>
              <option>Grade 3</option>
              <option>Grade 4</option>
              <option>Grade 5</option>
              <option>Grade 6</option>
              <option>Grade 7</option>
              <option>Grade 8</option>
              <option>Grade 9</option>
              <option>Grade 10</option>
              <option>Grade 11</option>
              <option>Grade 12</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">
              Message (optional)
            </label>
            <textarea
              name="message"
              rows={3}
              className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 focus:border-gold-500 transition resize-none"
              placeholder="Any specific queries or information..."
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Submitting...
              </>
            ) : (
              "Submit Enquiry"
            )}
          </Button>
        </form>
      )}
    </div>
  )
}