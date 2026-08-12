"use client"

import React, { useEffect, useState, useCallback } from "react"
import { Save, RotateCcw, AlertCircle, X, Image as ImageIcon, Check } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { CollectionEditor, type FieldConfig } from "@/components/admin/CollectionEditor"
import { api } from "@/lib/api"
import type { AboutContent, MediaAsset, CoreValue, InfrastructureItem, Achievement } from "@/types"

const coreValueFields: FieldConfig[] = [
  { key: "title", label: "Title", required: true },
  { key: "text", label: "Description", type: "textarea", required: true },
  { key: "icon", label: "Icon (emoji or name)", required: true },
  { key: "order", label: "Order", type: "number" },
]

const infrastructureFields: FieldConfig[] = [
  { key: "title", label: "Title", required: true },
  { key: "text", label: "Description", type: "textarea", required: true },
  { key: "icon", label: "Icon (emoji or name)", required: true },
  { key: "image", label: "Image URL", placeholder: "https://res.cloudinary.com/..." },
]

const achievementFields: FieldConfig[] = [
  { key: "title", label: "Title", required: true },
  { key: "text", label: "Description", type: "textarea", required: true },
  { key: "year", label: "Year", required: true },
]

export default function AboutManagementPage() {
  const [data, setData] = useState<AboutContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([])
  const [showMediaPicker, setShowMediaPicker] = useState(false)

  const fetchContent = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [res, mediaRes] = await Promise.all([
        api.about.get(),
        api.media.getAll({ limit: 50 }).catch(() => ({ items: [], total: 0, page: 1, limit: 50 }))
      ])
      setData(res)
      setMediaAssets(mediaRes.items || [])
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load About page content")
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
      const payload: Partial<AboutContent> = {
        overviewTitle: data.overviewTitle,
        overviewText: data.overviewText,
        historyTitle: data.historyTitle,
        historyText: data.historyText,
        foundedYear: Number(data.foundedYear) || 1952,
        visionTitle: data.visionTitle,
        visionText: data.visionText,
        missionTitle: data.missionTitle,
        missionText: data.missionText,
        principalName: data.principalName,
        principalTitle: data.principalTitle,
        principalMessage: data.principalMessage,
        principalImage: data.principalImage,
      }

      const updated = await api.about.update(payload)
      setData(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to save About page changes")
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
        {error || "Failed to load About content."}
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-600">About Page</h1>
          <p className="text-xs text-navy-400 mt-1">
            Manage school overview, history, vision, mission, principal&apos;s message, and collections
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

      {/* Media Library Selector Modal */}
      {showMediaPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/50 backdrop-blur-sm p-4" onClick={(e) => e.target === e.currentTarget && setShowMediaPicker(false)}>
          <div className="w-full max-w-3xl max-h-[80vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-navy-100 overflow-hidden">
            <div className="p-5 border-b border-navy-100 flex items-center justify-between bg-navy-50">
              <h3 className="font-display font-bold text-navy-600">Select Principal Image from Media Library</h3>
              <button onClick={() => setShowMediaPicker(false)} className="p-1 rounded-lg hover:bg-navy-100 text-navy-400">
                <X size={16} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              {mediaAssets.length === 0 ? (
                <div className="text-center py-12 text-navy-400 text-sm">
                  No images found in Media Library. Upload images in the Admin → Media section first.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {mediaAssets.map((asset) => (
                    <button
                      key={asset.id}
                      onClick={() => { setData({ ...data, principalImage: asset.url }); setShowMediaPicker(false) }}
                      className="group relative rounded-xl overflow-hidden border border-navy-100 hover:border-gold-500 hover:shadow-md transition text-left"
                    >
                      <img src={asset.url} alt={asset.alt || "Media"} className="w-full h-32 object-cover" />
                      <div className="absolute inset-0 bg-navy-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Check size={20} className="text-gold-500 font-bold" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Success / Error Alerts */}
      {saved && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
          About page content updated successfully!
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
        {/* Overview Section */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            School Overview
          </h2>
          <Input label="Overview Title" value={data.overviewTitle} onChange={(e) => setData({ ...data, overviewTitle: e.target.value })} />
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">Overview Text</label>
            <textarea rows={4} value={data.overviewText} onChange={(e) => setData({ ...data, overviewText: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
          </div>
        </div>

        {/* Principal's Message Section */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            Principal&apos;s Message
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Principal Name" value={data.principalName} onChange={(e) => setData({ ...data, principalName: e.target.value })} />
            <Input label="Principal Title / Designation" value={data.principalTitle} onChange={(e) => setData({ ...data, principalTitle: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">Principal Image URL (Portrait)</label>
            <div className="flex gap-2">
              <Input type="url" value={data.principalImage || ""} onChange={(e) => setData({ ...data, principalImage: e.target.value })} placeholder="https://res.cloudinary.com/..." className="flex-1" />
              <Button type="button" variant="secondary" onClick={() => setShowMediaPicker(true)}>
                <ImageIcon size={14} /> Select from Media
              </Button>
            </div>
            {data.principalImage && (
              <div className="mt-3">
                <p className="text-xs text-navy-400 mb-1">Current Principal Portrait Preview:</p>
                <img src={data.principalImage} alt="Principal Preview" className="w-32 h-40 object-cover rounded-lg border border-navy-100" />
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">Principal Message</label>
            <textarea rows={5} value={data.principalMessage} onChange={(e) => setData({ ...data, principalMessage: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
          </div>
        </div>

        {/* History, Vision & Mission Section */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            History, Vision & Mission
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="History Section Title" value={data.historyTitle} onChange={(e) => setData({ ...data, historyTitle: e.target.value })} />
            <Input label="Founded Year" type="number" value={String(data.foundedYear || 1952)} onChange={(e) => setData({ ...data, foundedYear: parseInt(e.target.value) || 1952 })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-1.5">History Text</label>
            <textarea rows={4} value={data.historyText} onChange={(e) => setData({ ...data, historyText: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <Input label="Vision Section Title" value={data.visionTitle} onChange={(e) => setData({ ...data, visionTitle: e.target.value })} />
            <Input label="Mission Section Title" value={data.missionTitle} onChange={(e) => setData({ ...data, missionTitle: e.target.value })} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-1.5">Vision Statement</label>
              <textarea rows={4} value={data.visionText} onChange={(e) => setData({ ...data, visionText: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-1.5">Mission Statement</label>
              <textarea rows={4} value={data.missionText} onChange={(e) => setData({ ...data, missionText: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
            </div>
          </div>
        </div>
      </form>

      {/* CORE VALUES — Collection Editor */}
      <CollectionEditor<CoreValue>
        title="Core Values"
        description="Manage the core values displayed on the About page."
        items={data.coreValues || []}
        fields={coreValueFields}
        onCreate={async (formData) => {
          await api.about.coreValues.create(formData as Omit<CoreValue, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.about.coreValues.update(id, formData as Partial<CoreValue>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.about.coreValues.delete(id)
          await fetchContent()
        }}
        onReorder={async (items) => {
          await api.about.coreValues.reorder(items)
          await fetchContent()
        }}
      />

      {/* INFRASTRUCTURE — Collection Editor */}
      <CollectionEditor<InfrastructureItem>
        title="Infrastructure"
        description="Manage infrastructure items displayed on the About page."
        items={data.infrastructure || []}
        fields={infrastructureFields}
        onCreate={async (formData) => {
          await api.about.infrastructure.create(formData as Omit<InfrastructureItem, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.about.infrastructure.update(id, formData as Partial<InfrastructureItem>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.about.infrastructure.delete(id)
          await fetchContent()
        }}
      />

      {/* ACHIEVEMENTS — Collection Editor */}
      <CollectionEditor<Achievement>
        title="Achievements"
        description="Manage school achievements displayed on the About page."
        items={data.achievements || []}
        fields={achievementFields}
        onCreate={async (formData) => {
          await api.about.achievements.create(formData as Omit<Achievement, "id">)
          await fetchContent()
        }}
        onUpdate={async (id, formData) => {
          await api.about.achievements.update(id, formData as Partial<Achievement>)
          await fetchContent()
        }}
        onDelete={async (id) => {
          await api.about.achievements.delete(id)
          await fetchContent()
        }}
      />
    </div>
  )
}
