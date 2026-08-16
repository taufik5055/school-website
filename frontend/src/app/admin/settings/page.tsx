"use client"

import { useEffect, useState } from "react"
import { Save, RotateCcw, AlertCircle, Check, X } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { api } from "@/lib/api"
import type { WebsiteSettings } from "@/types"

export default function SettingsPage() {
  const [data, setData] = useState<WebsiteSettings | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchSettings = async () => {
    setError(null)
    try {
      const res = await api.settings.get()
      setData(res)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load settings")
    }
  }

  useEffect(() => {
    fetchSettings()
  }, [])

  const handleSave = async () => {
    if (!data) return
    setSaving(true)
    setSaved(false)
    setError(null)
    try {
      const updated = await api.settings.update(data)
      setData(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to save settings")
    } finally {
      setSaving(false)
    }
  }

  if (!data) return <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full mx-auto mt-20" />

  const update = (key: keyof WebsiteSettings, value: string) => setData({ ...data, [key]: value })

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-600">Website Settings</h1>
          <p className="text-xs text-navy-400 mt-1">Manage general school information, contact details, and social media links.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={fetchSettings} disabled={saving}><RotateCcw size={14} /> Reset</Button>
          <Button onClick={handleSave} disabled={saving}><Save size={14} /> {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}</Button>
        </div>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium flex items-center gap-2">
          <Check size={16} /> Website settings saved successfully!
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

      <div className="space-y-8">
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm">
          <h2 className="font-display font-bold text-lg text-navy-600 mb-4">General Information</h2>
          <div className="space-y-4">
            <Input label="School Name" value={data.schoolName} onChange={(e) => update("schoolName", e.target.value)} />
            <Input label="Tagline" value={data.tagline} onChange={(e) => update("tagline", e.target.value)} />
            <Input label="Logo URL" value={data.logo} onChange={(e) => update("logo", e.target.value)} />
          </div>
        </div>

        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm">
          <h2 className="font-display font-bold text-lg text-navy-600 mb-4">Contact Information</h2>
          <div className="space-y-4">
            <Input label="Phone" value={data.phone} onChange={(e) => update("phone", e.target.value)} />
            <div>
              <Input label="Email Address (Optional)" type="text" value={data.email || ""} onChange={(e) => update("email", e.target.value)} placeholder="info@school.edu" />
              <p className="text-[11px] text-navy-400 mt-1">Official contact email address. Leave blank if optional.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-1.5">Address</label>
              <textarea rows={3} value={data.address} onChange={(e) => update("address", e.target.value)} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
            </div>
            <Input label="Google Maps Embed URL" value={data.googleMapsUrl} onChange={(e) => update("googleMapsUrl", e.target.value)} />
          </div>
        </div>

        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm">
          <h2 className="font-display font-bold text-lg text-navy-600 mb-4">Social Media Links</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Facebook URL" value={data.facebookUrl} onChange={(e) => update("facebookUrl", e.target.value)} />
            <Input label="Instagram URL" value={data.instagramUrl} onChange={(e) => update("instagramUrl", e.target.value)} />
            <Input label="Twitter/X URL" value={data.twitterUrl} onChange={(e) => update("twitterUrl", e.target.value)} />
            <Input label="YouTube URL" value={data.youtubeUrl} onChange={(e) => update("youtubeUrl", e.target.value)} />
            <Input label="LinkedIn URL" value={data.linkedinUrl} onChange={(e) => update("linkedinUrl", e.target.value)} />
          </div>
        </div>
      </div>
    </div>
  )
}