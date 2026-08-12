"use client"

import React, { useEffect, useState, useCallback } from "react"
import { Save, RotateCcw, AlertCircle, X } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { CollectionEditor, type FieldConfig } from "@/components/admin/CollectionEditor"
import { api } from "@/lib/api"
import type { AdmissionsContent, AdmissionStep, RequiredDocument, FeeStructure, AdmissionDate, FAQ } from "@/types"

const stepFields: FieldConfig[] = [
  { key: "title", label: "Step Title", required: true },
  { key: "text", label: "Step Description", type: "textarea", required: true },
  { key: "order", label: "Order", type: "number" },
]

const documentFields: FieldConfig[] = [
  { key: "title", label: "Document Name", required: true },
]

const feeFields: FieldConfig[] = [
  { key: "grade", label: "Grade / Category", required: true },
  { key: "annualFee", label: "Annual Fee", required: true },
]

const dateFields: FieldConfig[] = [
  { key: "title", label: "Event / Label", required: true },
  { key: "date", label: "Date", required: true },
]

const faqFields: FieldConfig[] = [
  { key: "question", label: "Question", required: true },
  { key: "answer", label: "Answer", type: "textarea", required: true },
  { key: "order", label: "Order", type: "number" },
]

export default function AdmissionsManagementPage() {
  const [data, setData] = useState<AdmissionsContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchContent = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.admissions.get()
      setData(res)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load Admissions page content")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchContent() }, [fetchContent])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!data) return

    setSaving(true)
    setSaved(false)
    setError(null)

    try {
      const payload: Partial<AdmissionsContent> = {
        processTitle: data.processTitle,
        eligibilityTitle: data.eligibilityTitle,
        eligibilityText: data.eligibilityText,
        documentsTitle: data.documentsTitle,
        feeTitle: data.feeTitle,
        datesTitle: data.datesTitle,
      }

      const updated = await api.admissions.update(payload)
      setData(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to save Admissions page changes")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!data) {
    return (
      <div className="p-6 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
        {error || "Failed to load Admissions content."}
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-600">Admissions Page</h1>
          <p className="text-xs text-navy-400 mt-1">
            Manage admission process, eligibility, documents, fees, dates, and FAQs
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" type="button" onClick={fetchContent} disabled={saving}>
            <RotateCcw size={14} /> Reset
          </Button>
          <Button type="button" onClick={handleSave} disabled={saving}>
            <Save size={14} /> {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
          </Button>
        </div>
      </div>

      {/* Success / Error Alerts */}
      {saved && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
          Admissions content updated successfully!
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between text-red-700 text-sm">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
          <button onClick={() => setError(null)} className="text-red-500 hover:text-red-700">
            <X size={14} />
          </button>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* Process & Eligibility Section */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            Process & Eligibility
          </h2>
          <Input label="Process Section Title" value={data.processTitle} onChange={(e) => setData({ ...data, processTitle: e.target.value })} />
          <Input label="Eligibility Section Title" value={data.eligibilityTitle} onChange={(e) => setData({ ...data, eligibilityTitle: e.target.value })} />
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">Eligibility Text</label>
            <textarea rows={4} value={data.eligibilityText} onChange={(e) => setData({ ...data, eligibilityText: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
          </div>
        </div>

        {/* Section Titles */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            Section Headings
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <Input label="Documents Section Title" value={data.documentsTitle} onChange={(e) => setData({ ...data, documentsTitle: e.target.value })} />
            <Input label="Fee Structure Section Title" value={data.feeTitle} onChange={(e) => setData({ ...data, feeTitle: e.target.value })} />
            <Input label="Important Dates Section Title" value={data.datesTitle} onChange={(e) => setData({ ...data, datesTitle: e.target.value })} />
          </div>
        </div>
      </form>

      {/* ADMISSION STEPS — Collection Editor */}
      <CollectionEditor<AdmissionStep>
        title="Admission Steps"
        description="Manage the admission process steps displayed on the public website."
        items={data.steps || []}
        fields={stepFields}
        onCreate={async (formData) => {
          await api.admissions.steps.create(formData as Omit<AdmissionStep, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.admissions.steps.update(id, formData as Partial<AdmissionStep>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.admissions.steps.delete(id)
          await fetchContent()
        }}
        onReorder={async (items) => {
          await api.admissions.steps.reorder(items)
          await fetchContent()
        }}
      />

      {/* REQUIRED DOCUMENTS — Collection Editor */}
      <CollectionEditor<RequiredDocument>
        title="Required Documents"
        description="Manage the list of documents required for admission."
        items={data.requiredDocuments || []}
        fields={documentFields}
        onCreate={async (formData) => {
          await api.admissions.documents.create(formData as Omit<RequiredDocument, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.admissions.documents.update(id, formData as Partial<RequiredDocument>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.admissions.documents.delete(id)
          await fetchContent()
        }}
      />

      {/* FEE STRUCTURES — Collection Editor */}
      <CollectionEditor<FeeStructure>
        title="Fee Structures"
        description="Manage fee structures for different grades and categories."
        items={data.feeStructures || []}
        fields={feeFields}
        onCreate={async (formData) => {
          await api.admissions.fees.create(formData as Omit<FeeStructure, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.admissions.fees.update(id, formData as Partial<FeeStructure>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.admissions.fees.delete(id)
          await fetchContent()
        }}
      />

      {/* ADMISSION DATES — Collection Editor */}
      <CollectionEditor<AdmissionDate>
        title="Admission Dates"
        description="Manage important admission dates and deadlines."
        items={data.admissionDates || []}
        fields={dateFields}
        onCreate={async (formData) => {
          await api.admissions.dates.create(formData as Omit<AdmissionDate, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.admissions.dates.update(id, formData as Partial<AdmissionDate>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.admissions.dates.delete(id)
          await fetchContent()
        }}
      />

      {/* FAQs — Collection Editor */}
      <CollectionEditor<FAQ>
        title="FAQs"
        description="Manage frequently asked questions about admissions."
        items={data.faqs || []}
        fields={faqFields}
        onCreate={async (formData) => {
          await api.admissions.faqs.create(formData as Omit<FAQ, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.admissions.faqs.update(id, formData as Partial<FAQ>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.admissions.faqs.delete(id)
          await fetchContent()
        }}
        onReorder={async (items) => {
          await api.admissions.faqs.reorder(items)
          await fetchContent()
        }}
      />
    </div>
  )
}
