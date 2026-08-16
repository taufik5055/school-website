"use client"

import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { AdmissionForm } from "@/features/admissions/components/AdmissionForm"

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col">
      <Header onApplyNow={() => setIsModalOpen(true)} />
      <main className="flex-1 pt-[72px]">
        {children}
      </main>
      <Footer />

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-navy-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg z-10 max-h-[90vh] overflow-y-auto rounded-2xl"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-navy-100/80 hover:bg-navy-200 text-navy-600 flex items-center justify-center transition"
                aria-label="Close"
              >
                <X size={16} />
              </button>
              <AdmissionForm />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
