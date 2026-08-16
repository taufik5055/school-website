"use client"

import React, { useEffect, useState, useCallback } from "react"
import { Save, RotateCcw, AlertCircle, X, Check } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { CollectionEditor, type FieldConfig } from "@/components/admin/CollectionEditor"
import { api } from "@/lib/api"
import type { FacilitiesContent, FacilityItem, EnvironmentHighlight } from "@/types"

const facilityItemFields: FieldConfig[] = [
  { key: "title", label: "Facility Name", required: true },
  { key: "description", label: "Description", type: "textarea", required: true },
  { key: "icon", label: "Icon Name (Building2, Cpu, BookOpen, Activity, Sparkles, ShieldCheck)", placeholder: "Building2" },
  { key: "category", label: "Category Badge (e.g. Academic Space, Innovation Hub, Research)", placeholder: "Academic Space" },
  { key: "image", label: "Image URL", placeholder: "https://..." },
  { key: "order", label: "Order", type: "number" },
]

const highlightFields: FieldConfig[] = [
  { key: "title", label: "Highlight Title", required: true },
  { key: "description", label: "Description", type: "textarea", required: true },
  { key: "icon", label: "Icon Name", placeholder: "CheckCircle2" },
  { key: "order", label: "Order", type: "number" },
]

export default function AdminFacilitiesPage() {
  const [data, setData] = useState<FacilitiesContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchContent = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.facilities.getAdmin()
      setData(res)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load Facilities content")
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
      const payload: Partial<FacilitiesContent> = {
        pageTitle: data.pageTitle,
        heroEyebrow: data.heroEyebrow,
        heroHeading: data.heroHeading,
        heroDescription: data.heroDescription,
        heroImage: data.heroImage,
        heroImageAlt: data.heroImageAlt,
        isPublished: data.isPublished,
        overviewTitle: data.overviewTitle,
        overviewHeading: data.overviewHeading,
        overviewDescription: data.overviewDescription,
        sustainabilityTitle: data.sustainabilityTitle,
        sustainabilityDescription: data.sustainabilityDescription,
        ctaHeading: data.ctaHeading,
        ctaDescription: data.ctaDescription,
        ctaButtonLabel: data.ctaButtonLabel,
        ctaDestination: data.ctaDestination,
        ctaEnabled: data.ctaEnabled,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
        seoOgImage: data.seoOgImage,
      }

      const updated = await api.facilities.update(payload)
      setData(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to save Facilities changes")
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
        {error || "Failed to load Facilities content."}
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-600">Campus & Facilities</h1>
          <p className="text-xs text-navy-400 mt-1">
            Manage hero, campus overview, infrastructure items, environment highlights, and CTA for the Facilities page.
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

      {/* Alerts */}
      {saved && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium flex items-center gap-2">
          <Check size={16} /> Facilities page content updated successfully!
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
        {/* Hero Settings */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            Hero & Page Settings
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Page Title" value={data.pageTitle} onChange={(e) => setData({ ...data, pageTitle: e.target.value })} />
            <Input label="Hero Eyebrow" value={data.heroEyebrow} onChange={(e) => setData({ ...data, heroEyebrow: e.target.value })} />
          </div>
          <Input label="Hero Heading" value={data.heroHeading} onChange={(e) => setData({ ...data, heroHeading: e.target.value })} />
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">Hero Description</label>
            <textarea rows={3} value={data.heroDescription} onChange={(e) => setData({ ...data, heroDescription: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Hero Image URL" value={data.heroImage} onChange={(e) => setData({ ...data, heroImage: e.target.value })} placeholder="https://..." />
            <Input label="Hero Image Alt Text" value={data.heroImageAlt} onChange={(e) => setData({ ...data, heroImageAlt: e.target.value })} />
          </div>
          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-navy-600">Published</label>
            <input type="checkbox" checked={data.isPublished} onChange={(e) => setData({ ...data, isPublished: e.target.checked })} className="w-4 h-4 accent-gold-500" />
          </div>
        </div>

        {/* Overview Settings */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            Campus Overview & Infrastructure Section
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Section Label" value={data.overviewTitle} onChange={(e) => setData({ ...data, overviewTitle: e.target.value })} />
            <Input label="Section Heading" value={data.overviewHeading} onChange={(e) => setData({ ...data, overviewHeading: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">Overview Description</label>
            <textarea rows={3} value={data.overviewDescription} onChange={(e) => setData({ ...data, overviewDescription: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
          </div>
        </div>

        {/* Sustainability Settings */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            Sustainability & Environment Section
          </h2>
          <Input label="Section Title" value={data.sustainabilityTitle} onChange={(e) => setData({ ...data, sustainabilityTitle: e.target.value })} />
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">Sustainability Description</label>
            <textarea rows={3} value={data.sustainabilityDescription} onChange={(e) => setData({ ...data, sustainabilityDescription: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
          </div>
        </div>

        {/* CTA Settings */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            Call to Action
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="CTA Heading" value={data.ctaHeading} onChange={(e) => setData({ ...data, ctaHeading: e.target.value })} />
            <Input label="Button Label" value={data.ctaButtonLabel} onChange={(e) => setData({ ...data, ctaButtonLabel: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">CTA Description</label>
            <textarea rows={2} value={data.ctaDescription} onChange={(e) => setData({ ...data, ctaDescription: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="CTA Destination URL" value={data.ctaDestination} onChange={(e) => setData({ ...data, ctaDestination: e.target.value })} placeholder="/admissions" />
            <div className="flex items-center gap-3 pt-6">
              <label className="text-sm font-medium text-navy-600">CTA Enabled</label>
              <input type="checkbox" checked={data.ctaEnabled} onChange={(e) => setData({ ...data, ctaEnabled: e.target.checked })} className="w-4 h-4 accent-gold-500" />
            </div>
          </div>
        </div>

        {/* SEO Settings */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            SEO Settings
          </h2>
          <Input label="SEO Title" value={data.seoTitle} onChange={(e) => setData({ ...data, seoTitle: e.target.value })} />
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">SEO Description</label>
            <textarea rows={2} value={data.seoDescription} onChange={(e) => setData({ ...data, seoDescription: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
          </div>
          <Input label="OG Image URL" value={data.seoOgImage} onChange={(e) => setData({ ...data, seoOgImage: e.target.value })} placeholder="https://..." />
        </div>
      </form>

      {/* Environment Highlights Collection */}
      <CollectionEditor<EnvironmentHighlight>
        title="Environment & Campus Highlights"
        description="Manage campus environmental and green infrastructure highlights."
        items={data.environmentHighlights || []}
        fields={highlightFields}
        onCreate={async (formData) => { await api.facilities.highlights.create(formData as Omit<EnvironmentHighlight, "id">); await fetchContent() }}
        onUpdate={async (id, formData) => { await api.facilities.highlights.update(id, formData as Partial<EnvironmentHighlight>); await fetchContent() }}
        onDelete={async (id) => { await api.facilities.highlights.delete(id); await fetchContent() }}
        onReorder={async (items) => { await api.facilities.highlights.reorder(items); await fetchContent() }}
      />

      {/* Facility Items Collection */}
      <CollectionEditor<FacilityItem>
        title="Campus Facility Items"
        description="Manage campus spaces and facility items (e.g. Smart Classrooms, STEM Labs, Digital Library)."
        items={data.facilityItems || []}
        fields={facilityItemFields}
        onCreate={async (formData) => { await api.facilities.items.create(formData as Omit<FacilityItem, "id">); await fetchContent() }}
        onUpdate={async (id, formData) => { await api.facilities.items.update(id, formData as Partial<FacilityItem>); await fetchContent() }}
        onDelete={async (id) => { await api.facilities.items.delete(id); await fetchContent() }}
        onReorder={async (items) => { await api.facilities.items.reorder(items); await fetchContent() }}
      />
    </div>
  )
}
