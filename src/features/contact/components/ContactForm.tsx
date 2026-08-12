"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Check, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { api } from "@/lib/api"
import type { InquiryCreate } from "@/types"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrors({})
    setIsSubmitting(true)

    const form = e.currentTarget
    const data: InquiryCreate = {
      name: (form.fullName as HTMLInputElement).value,
      email: (form.email as HTMLInputElement).value,
      phone: (form.phone as HTMLInputElement).value,
      message: [
        `Subject: ${(form.subject as HTMLInputElement).value}`,
        (form.message as HTMLTextAreaElement).value,
      ].join("\n"),
      source: "contact-page",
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
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="p-8 rounded-2xl bg-white border border-navy-100 shadow-lg"
    >
      <h2 className="font-display text-2xl font-bold text-navy-600 mb-6">
        Send Us a Message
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
            Message Sent
          </h3>
          <p className="text-navy-400 text-sm">
            Thank you for reaching out. We'll respond within 24 hours.
          </p>
          <Button
            variant="ghost"
            className="mt-6"
            onClick={() => setIsSubmitted(false)}
          >
            Send Another Message
          </Button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <Input
              name="fullName"
              label="Full Name *"
              required
              placeholder="Your name"
            />
            <Input
              name="email"
              type="email"
              label="Email *"
              required
              placeholder="you@email.com"
              error={errors.email}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <Input
              name="phone"
              type="tel"
              label="Phone *"
              required
              placeholder="+91 98765 43210"
            />
            <Input
              name="subject"
              label="Subject *"
              required
              placeholder="How can we help?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">
              Message <span className="text-red-400">*</span>
            </label>
            <textarea
              name="message"
              rows={5}
              required
              className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 focus:border-gold-500 transition resize-none"
              placeholder="Tell us more about your enquiry..."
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
                <Loader2 size={14} className="animate-spin" /> Sending...
              </>
            ) : (
              <>
                <Send size={14} /> Send Message
              </>
            )}
          </Button>

          <p className="text-xs text-navy-300 text-center">
            Your information is secure and will only be used to respond to your
            enquiry.
          </p>
        </form>
      )}
    </motion.div>
  )
}