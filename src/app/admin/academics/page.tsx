"use client"

import React, { useEffect, useState, useCallback } from "react"
import { Save, RotateCcw, AlertCircle, X } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { CollectionEditor, type FieldConfig } from "@/components/admin/CollectionEditor"
import { api } from "@/lib/api"
import type { AcademicsContent, Programme, Department, Facility, CurriculumHighlight } from "@/types"

const programmeFields: FieldConfig[] = [
  { key: "title", label: "Programme Name", required: true },
  { key: "text", label: "Description", type: "textarea", required: true },
  { key: "ageRange", label: "Age Range", placeholder: "e.g. 3-5 years", required: true },
  { key: "icon", label: "Icon (emoji or name)", required: true },
  { key: "order", label: "Order", type: "number" },
]

const departmentFields: FieldConfig[] = [
  { key: "title", label: "Department Name", required: true },
  { key: "headName", label: "Head of Department", required: true },
  { key: "headImage", label: "Head Image URL", placeholder: "https://res.cloudinary.com/..." },
]

const facilityFields: FieldConfig[] = [
  { key: "title", label: "Facility Name", required: true },
  { key: "text", label: "Description", type: "textarea", required: true },
  { key: "icon", label: "Icon (emoji or name)", required: true },
  { key: "image", label: "Image URL", placeholder: "https://res.cloudinary.com/..." },
]

const curriculumHighlightFields: FieldConfig[] = [
  { key: "title", label: "Title", required: true },
  { key: "text", label: "Description", type: "textarea", required: true },
  { key: "icon", label: "Icon (emoji or name)", required: true },
]

export default function AcademicsManagementPage() {
  const [data, setData] = useState<AcademicsContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchContent = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.academics.get()
      setData(res)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load Academics page content")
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
      const payload: Partial<AcademicsContent> = {
        methodologyTitle: data.methodologyTitle,
        methodologyText: data.methodologyText,
      }

      const updated = await api.academics.update(payload)
      setData(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to save Academics page changes")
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
        {error || "Failed to load Academics content."}
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-600">Academics Page</h1>
          <p className="text-xs text-navy-400 mt-1">
            Manage academic methodology, curriculum highlights, programmes, and facilities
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
          Academics content updated successfully!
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
        {/* Methodology Section */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            Academic Methodology
          </h2>
          <Input
            label="Methodology Section Title"
            value={data.methodologyTitle}
            onChange={(e) => setData({ ...data, methodologyTitle: e.target.value })}
          />
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">Methodology Text</label>
            <textarea
              rows={5}
              value={data.methodologyText}
              onChange={(e) => setData({ ...data, methodologyText: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none"
            />
          </div>
        </div>
      </form>

      {/* PROGRAMMES — Collection Editor */}
      <CollectionEditor<Programme>
        title="Programmes"
        description="Manage academic programmes offered by the school."
        items={data.programmes || []}
        fields={programmeFields}
        onCreate={async (formData) => {
          await api.academics.programmes.create(formData as Omit<Programme, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.academics.programmes.update(id, formData as Partial<Programme>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.academics.programmes.delete(id)
          await fetchContent()
        }}
        onReorder={async (items) => {
          await api.academics.programmes.reorder(items)
          await fetchContent()
        }}
      />

      {/* DEPARTMENTS — Collection Editor */}
      <CollectionEditor<Department>
        title="Departments"
        description="Manage academic departments and their heads."
        items={data.departments || []}
        fields={departmentFields}
        onCreate={async (formData) => {
          await api.academics.departments.create(formData as Omit<Department, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.academics.departments.update(id, formData as Partial<Department>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.academics.departments.delete(id)
          await fetchContent()
        }}
      />

      {/* FACILITIES — Collection Editor */}
      <CollectionEditor<Facility>
        title="Facilities"
        description="Manage school facilities displayed on the Academics page."
        items={data.facilities || []}
        fields={facilityFields}
        onCreate={async (formData) => {
          await api.academics.facilities.create(formData as Omit<Facility, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.academics.facilities.update(id, formData as Partial<Facility>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.academics.facilities.delete(id)
          await fetchContent()
        }}
      />

      {/* CURRICULUM HIGHLIGHTS — Collection Editor */}
      <CollectionEditor<CurriculumHighlight>
        title="Curriculum Highlights"
        description="Manage curriculum highlights and key features."
        items={data.curriculumHighlights || []}
        fields={curriculumHighlightFields}
        onCreate={async (formData) => {
          await api.academics.curriculumHighlights.create(formData as Omit<CurriculumHighlight, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.academics.curriculumHighlights.update(id, formData as Partial<CurriculumHighlight>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.academics.curriculumHighlights.delete(id)
          await fetchContent()
        }}
      />
    </div>
  )
}
