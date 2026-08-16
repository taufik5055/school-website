"use client"

import React, { useEffect, useState, useCallback } from "react"
import { Save, RotateCcw, AlertCircle, X, Check } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { CollectionEditor, type FieldConfig } from "@/components/admin/CollectionEditor"
import { api } from "@/lib/api"
import type { SportsContent, SportDiscipline, SportsAchievement, PhilosophyPillar } from "@/types"

const disciplineFields: FieldConfig[] = [
  { key: "title", label: "Sport Title", required: true },
  { key: "description", label: "Description", type: "textarea", required: true },
  { key: "icon", label: "Icon (Activity, Trophy, Award, Shield, Users, Sparkles)", placeholder: "Activity" },
  { key: "category", label: "Category Badge (e.g. Outdoor, Indoor, Aquatics)", placeholder: "Outdoor" },
  { key: "image", label: "Image URL", placeholder: "https://..." },
  { key: "order", label: "Order", type: "number" },
]

const pillarFields: FieldConfig[] = [
  { key: "title", label: "Pillar Title", required: true },
  { key: "description", label: "Description", type: "textarea", required: true },
  { key: "icon", label: "Icon Name", placeholder: "CheckCircle2" },
  { key: "order", label: "Order", type: "number" },
]

const achievementFields: FieldConfig[] = [
  { key: "title", label: "Achievement Title", required: true },
  { key: "description", label: "Description", type: "textarea", required: true },
  { key: "year", label: "Year", placeholder: "2024" },
  { key: "image", label: "Image URL", placeholder: "https://..." },
  { key: "order", label: "Order", type: "number" },
]

export default function AdminSportsPage() {
  const [data, setData] = useState<SportsContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchContent = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.sports.getAdmin()
      setData(res)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load Sports content")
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
      const payload: Partial<SportsContent> = {
        pageTitle: data.pageTitle,
        heroEyebrow: data.heroEyebrow,
        heroHeading: data.heroHeading,
        heroDescription: data.heroDescription,
        heroImage: data.heroImage,
        heroImageAlt: data.heroImageAlt,
        isPublished: data.isPublished,
        philosophyTitle: data.philosophyTitle,
        philosophyHeading: data.philosophyHeading,
        philosophyDescription: data.philosophyDescription,
        coachingTitle: data.coachingTitle,
        coachingDescription: data.coachingDescription,
        coachingImage: data.coachingImage,
        coachingHighlights: data.coachingHighlights,
        ctaHeading: data.ctaHeading,
        ctaDescription: data.ctaDescription,
        ctaButtonLabel: data.ctaButtonLabel,
        ctaDestination: data.ctaDestination,
        ctaEnabled: data.ctaEnabled,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
        seoOgImage: data.seoOgImage,
      }

      const updated = await api.sports.update(payload)
      setData(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to save Sports changes")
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
        {error || "Failed to load Sports content."}
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-600">Sports & Athletics</h1>
          <p className="text-xs text-navy-400 mt-1">
            Manage hero, philosophy, disciplines, coaching, achievements, and CTA for the Sports page.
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
          <Check size={16} /> Sports page content updated successfully!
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

        {/* Philosophy Settings */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            Athletic Philosophy Section
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Section Label" value={data.philosophyTitle} onChange={(e) => setData({ ...data, philosophyTitle: e.target.value })} />
            <Input label="Section Heading" value={data.philosophyHeading} onChange={(e) => setData({ ...data, philosophyHeading: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">Philosophy Description</label>
            <textarea rows={3} value={data.philosophyDescription} onChange={(e) => setData({ ...data, philosophyDescription: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
          </div>
        </div>

        {/* Coaching Settings */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            Coaching & Training Section
          </h2>
          <Input label="Section Title" value={data.coachingTitle} onChange={(e) => setData({ ...data, coachingTitle: e.target.value })} />
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">Coaching Description</label>
            <textarea rows={3} value={data.coachingDescription} onChange={(e) => setData({ ...data, coachingDescription: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
          </div>
          <Input label="Coaching Image URL" value={data.coachingImage} onChange={(e) => setData({ ...data, coachingImage: e.target.value })} placeholder="https://..." />
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">Coaching Highlights (one per line)</label>
            <textarea
              rows={4}
              value={(data.coachingHighlights || []).join("\n")}
              onChange={(e) => setData({ ...data, coachingHighlights: e.target.value.split("\n").filter(Boolean) })}
              className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none"
              placeholder="Certified Professional Coaches&#10;Individualized Training Plans&#10;Sports Science & Nutrition"
            />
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

      {/* Philosophy Pillars Collection */}
      <CollectionEditor<PhilosophyPillar>
        title="Philosophy Pillars"
        description="Manage athletic philosophy pillars displayed on the Sports page."
        items={data.philosophyPillars || []}
        fields={pillarFields}
        onCreate={async (formData) => { await api.sports.pillars.create(formData as Omit<PhilosophyPillar, "id">); await fetchContent() }}
        onUpdate={async (id, formData) => { await api.sports.pillars.update(id, formData as Partial<PhilosophyPillar>); await fetchContent() }}
        onDelete={async (id) => { await api.sports.pillars.delete(id); await fetchContent() }}
        onReorder={async (items) => { await api.sports.pillars.reorder(items); await fetchContent() }}
      />

      {/* Sports Disciplines Collection */}
      <CollectionEditor<SportDiscipline>
        title="Sports Disciplines"
        description="Manage sports programs and disciplines (e.g. Football, Basketball, Swimming)."
        items={data.disciplines || []}
        fields={disciplineFields}
        onCreate={async (formData) => { await api.sports.disciplines.create(formData as Omit<SportDiscipline, "id">); await fetchContent() }}
        onUpdate={async (id, formData) => { await api.sports.disciplines.update(id, formData as Partial<SportDiscipline>); await fetchContent() }}
        onDelete={async (id) => { await api.sports.disciplines.delete(id); await fetchContent() }}
        onReorder={async (items) => { await api.sports.disciplines.reorder(items); await fetchContent() }}
      />

      {/* Sports Achievements Collection */}
      <CollectionEditor<SportsAchievement>
        title="Competitions & Achievements"
        description="Manage athletic achievements, tournament wins, and competition results."
        items={data.achievements || []}
        fields={achievementFields}
        onCreate={async (formData) => { await api.sports.achievements.create(formData as Omit<SportsAchievement, "id">); await fetchContent() }}
        onUpdate={async (id, formData) => { await api.sports.achievements.update(id, formData as Partial<SportsAchievement>); await fetchContent() }}
        onDelete={async (id) => { await api.sports.achievements.delete(id); await fetchContent() }}
        onReorder={async (items) => { await api.sports.achievements.reorder(items); await fetchContent() }}
      />
    </div>
  )
}
