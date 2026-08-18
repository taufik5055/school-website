"use client"

import { useEffect, useState, useCallback } from "react"
import { motion } from "framer-motion"
import { Save, RotateCcw, Image as ImageIcon, X, Check, ArrowUp, ArrowDown, Trash2, Plus, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { CollectionEditor, type FieldConfig } from "@/components/admin/CollectionEditor"
import { api } from "@/lib/api"
import type { HomeContent, HeroImageItem, MediaAsset, WhyChooseItem, Testimonial, ExperienceStage } from "@/types"

const stageFields: FieldConfig[] = [
  { key: "title", label: "Stage Title (e.g. Discover, Explore, Learn, Lead, Grow)", required: true },
  { key: "shortDescription", label: "Short Story Summary", type: "textarea", required: true },
  { key: "description", label: "Full Stage Story", type: "textarea", required: true },
  { key: "icon", label: "Icon Name (Sparkles, Compass, GraduationCap, TrendingUp, Trophy)", required: false },
  { key: "image", label: "Image URL", placeholder: "https://...", required: false },
  { key: "ctaLabel", label: "Primary Button Label (e.g. Continue Journey)", placeholder: "Continue Journey", required: false },
  { key: "sourceReference", label: "Explore Details Destination URL (e.g. /about, /sports, /facilities)", placeholder: "/about", required: false },
]

const whyChooseFields: FieldConfig[] = [
  { key: "title", label: "Title", required: true },
  { key: "text", label: "Description", type: "textarea", required: true },
  { key: "icon", label: "Icon (emoji or name)", required: true },
  { key: "order", label: "Order", type: "number" },
]

const testimonialFields: FieldConfig[] = [
  { key: "name", label: "Person Name", required: true },
  { key: "role", label: "Role / Relationship (e.g. Parent, Student, Alumni, Teacher)", required: true },
  { key: "text", label: "Quote / Story", type: "textarea", required: true },
  { key: "image", label: "Image URL", placeholder: "https://res.cloudinary.com/..." },
  { key: "order", label: "Order", type: "number" },
]

export default function HomeManagementPage() {
  const [data, setData] = useState<HomeContent | null>(null)
  const [stages, setStages] = useState<ExperienceStage[]>([])
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([])
  const [mediaPickerTarget, setMediaPickerTarget] = useState<"heroSingle" | "heroSlider" | "principal" | null>(null)

  const fetchData = useCallback(async () => {
    try {
      const [homeRes, expRes, mediaRes] = await Promise.all([
        api.home.get(),
        api.experience.getAdmin().catch(() => ({ stages: [], interests: [] })),
        api.media.getAll({ limit: 50 }).catch(() => ({ items: [], total: 0, page: 1, limit: 50 })),
      ])
      setData(homeRes)
      setStages(expRes.stages || [])
      setMediaAssets(mediaRes.items || [])
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load Home content")
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const handleSave = async () => {
    if (!data) return
    setSaving(true)
    setSaved(false)
    setError(null)
    try {
      const payload: Partial<HomeContent> = {
        heroTitle: data.heroTitle,
        heroSubtitle: data.heroSubtitle,
        heroCtaText: data.heroCtaText,
        heroImage: data.heroImage,
        heroImages: data.heroImages,

        introTitle: data.introTitle,
        introText: data.introText,

        principalName: data.principalName,
        principalTitle: data.principalTitle,
        principalMessage: data.principalMessage,
        principalImage: data.principalImage,

        statStudents: data.statStudents,
        statFaculty: data.statFaculty,
        statYears: data.statYears,
        statPassRate: data.statPassRate,

        ctaTitle: data.ctaTitle,
        ctaSubtitle: data.ctaSubtitle,
      }

      const updated = await api.home.update(payload)
      setData(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to save Home page changes")
    } finally {
      setSaving(false)
    }
  }

  const selectMediaImage = (url: string) => {
    if (!data) return
    if (mediaPickerTarget === "heroSingle") {
      setData({ ...data, heroImage: url })
    } else if (mediaPickerTarget === "principal") {
      setData({ ...data, principalImage: url })
    } else if (mediaPickerTarget === "heroSlider") {
      const currentList = data.heroImages || []
      if (currentList.length < 3) {
        const newItem: HeroImageItem = {
          id: `hero-${Date.now()}`,
          url,
          alt: `Hero Slide ${currentList.length + 1}`,
          order: currentList.length,
        }
        const updatedList = [...currentList, newItem]
        setData({
          ...data,
          heroImage: updatedList[0]?.url || data.heroImage || "",
          heroImages: updatedList,
        })
      }
    }
    setMediaPickerTarget(null)
  }

  const handleRemoveHeroSlide = (index: number) => {
    if (!data) return
    const currentList = [...(data.heroImages || [])]
    currentList.splice(index, 1)
    const updatedList = currentList.map((item, idx) => ({ ...item, order: idx }))
    setData({
      ...data,
      heroImage: updatedList[0]?.url || "",
      heroImages: updatedList,
    })
  }

  const handleMoveHeroSlide = (index: number, direction: "up" | "down") => {
    if (!data) return
    const currentList = [...(data.heroImages || [])]
    const targetIdx = direction === "up" ? index - 1 : index + 1
    if (targetIdx < 0 || targetIdx >= currentList.length) return
    const temp = currentList[index]
    currentList[index] = currentList[targetIdx]
    currentList[targetIdx] = temp
    const updatedList = currentList.map((item, idx) => ({ ...item, order: idx }))
    setData({
      ...data,
      heroImage: updatedList[0]?.url || "",
      heroImages: updatedList,
    })
  }

  if (!data) {
    return <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full mx-auto mt-20" />
  }

  const heroList = data.heroImages || []
  const whyChooseItems = data.whyChooseItems || []
  const testimonials = data.testimonials || []

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-2xl font-bold text-navy-600">Home Page</h1>
          <p className="text-sm text-navy-400 mt-1">Manage your homepage content, hero banner slider, and messaging.</p>
        </motion.div>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={fetchData}><RotateCcw size={14} /> Reset</Button>
          <Button onClick={handleSave} disabled={saving}>
            <Save size={14} /> {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
          </Button>
        </div>
      </div>

      {saved && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium flex items-center gap-2">
          <Check size={16} /> Home page content saved successfully!
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between text-red-700 text-sm">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
          <button onClick={() => setError(null)} className="text-red-500 hover:text-red-700">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Media Library Selector Modal */}
      {mediaPickerTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/50 backdrop-blur-sm p-4" onClick={(e) => e.target === e.currentTarget && setMediaPickerTarget(null)}>
          <div className="w-full max-w-3xl max-h-[80vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-navy-100 overflow-hidden">
            <div className="p-5 border-b border-navy-100 flex items-center justify-between bg-navy-50">
              <h3 className="font-display font-bold text-navy-600">Select Image from Media Library</h3>
              <button onClick={() => setMediaPickerTarget(null)} className="p-1 rounded-lg hover:bg-navy-100 text-navy-400">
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
                      onClick={() => selectMediaImage(asset.url)}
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

      <div className="space-y-8">
        {/* Hero Section Content */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-6">
          <h2 className="font-display font-bold text-lg text-navy-600 border-b border-navy-50 pb-3">
            Hero Section Text & Messaging
          </h2>
          <div className="space-y-4">
            <Input label="Hero Title" value={data.heroTitle} onChange={(e) => setData({ ...data, heroTitle: e.target.value })} />
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-1.5">Hero Subtitle</label>
              <textarea rows={3} value={data.heroSubtitle} onChange={(e) => setData({ ...data, heroSubtitle: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
            </div>
            <Input label="CTA Button Text" value={data.heroCtaText} onChange={(e) => setData({ ...data, heroCtaText: e.target.value })} />
          </div>
        </div>

        {/* HERO IMAGES SLIDER */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-navy-50 pb-3">
            <div>
              <h2 className="font-display font-bold text-lg text-navy-600">Hero Images Slider (Max 3 Images)</h2>
              <p className="text-xs text-navy-400 mt-0.5">Select 1 to 3 campus/school images for the public Hero section. If &gt;1 image is selected, an automatic rotating slider is enabled.</p>
            </div>
            <Button type="button" variant="secondary" size="sm" disabled={heroList.length >= 3} onClick={() => setMediaPickerTarget("heroSlider")}>
              <Plus size={14} /> Add Hero Image ({heroList.length}/3)
            </Button>
          </div>

          <div className="space-y-4">
            {heroList.length === 0 ? (
              <div className="p-6 rounded-xl bg-navy-50/50 border border-dashed border-navy-200 text-center text-xs text-navy-400">
                No hero images added yet. Click &quot;Add Hero Image&quot; above to select up to 3 campus images from your Media Library.
              </div>
            ) : (
              <div className="space-y-3">
                {heroList.map((item, idx) => (
                  <div key={item.id || idx} className="flex items-center justify-between p-3.5 rounded-xl border border-navy-100 bg-navy-50/30 gap-4">
                    <div className="flex items-center gap-3.5 flex-1 min-w-0">
                      <span className="w-6 h-6 rounded-full bg-navy-200 text-navy-700 font-bold text-xs flex items-center justify-center flex-shrink-0">{idx + 1}</span>
                      <img src={item.url} alt={item.alt || `Slide ${idx + 1}`} className="w-20 h-14 object-cover rounded-lg border border-navy-100 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <Input value={item.url} onChange={(e) => { const updated = [...heroList]; updated[idx] = { ...updated[idx], url: e.target.value }; setData({ ...data, heroImages: updated }) }} placeholder="https://res.cloudinary.com/..." className="text-xs h-8" />
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button type="button" onClick={() => handleMoveHeroSlide(idx, "up")} disabled={idx === 0} className="p-1.5 rounded-lg border border-navy-200 text-navy-600 hover:bg-navy-100 disabled:opacity-30 disabled:pointer-events-none transition" title="Move Up"><ArrowUp size={14} /></button>
                      <button type="button" onClick={() => handleMoveHeroSlide(idx, "down")} disabled={idx === heroList.length - 1} className="p-1.5 rounded-lg border border-navy-200 text-navy-600 hover:bg-navy-100 disabled:opacity-30 disabled:pointer-events-none transition" title="Move Down"><ArrowDown size={14} /></button>
                      <button type="button" onClick={() => handleRemoveHeroSlide(idx)} className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition" title="Remove Slide"><Trash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm">
          <h2 className="font-display font-bold text-lg text-navy-600 mb-4">Quick Statistics</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input label="Students" type="number" value={String(data.statStudents)} onChange={(e) => setData({ ...data, statStudents: parseInt(e.target.value) || 0 })} />
            <Input label="Faculty" type="number" value={String(data.statFaculty)} onChange={(e) => setData({ ...data, statFaculty: parseInt(e.target.value) || 0 })} />
            <Input label="Years" type="number" value={String(data.statYears)} onChange={(e) => setData({ ...data, statYears: parseInt(e.target.value) || 0 })} />
            <Input label="Pass Rate" value={data.statPassRate} onChange={(e) => setData({ ...data, statPassRate: e.target.value })} />
          </div>
        </div>

        {/* CTA Banner */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm">
          <h2 className="font-display font-bold text-lg text-navy-600 mb-4">Call-to-Action Banner</h2>
          <div className="space-y-4">
            <Input label="CTA Title" value={data.ctaTitle} onChange={(e) => setData({ ...data, ctaTitle: e.target.value })} />
            <Input label="CTA Subtitle" value={data.ctaSubtitle} onChange={(e) => setData({ ...data, ctaSubtitle: e.target.value })} />
          </div>
        </div>

        {/* Principal */}
        <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm">
          <h2 className="font-display font-bold text-lg text-navy-600 mb-4">Principal&apos;s Message (Principal Portrait)</h2>
          <div className="space-y-4">
            <Input label="Name" value={data.principalName} onChange={(e) => setData({ ...data, principalName: e.target.value })} />
            <Input label="Title" value={data.principalTitle} onChange={(e) => setData({ ...data, principalTitle: e.target.value })} />
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-1.5">Message</label>
              <textarea rows={5} value={data.principalMessage} onChange={(e) => setData({ ...data, principalMessage: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-1.5">Principal Image URL (Portrait)</label>
              <div className="flex gap-2">
                <Input value={data.principalImage || ""} onChange={(e) => setData({ ...data, principalImage: e.target.value })} placeholder="https://res.cloudinary.com/..." className="flex-1" />
                <Button type="button" variant="secondary" onClick={() => setMediaPickerTarget("principal")}>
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
          </div>
        </div>

        {/* WHY CHOOSE US — Collection Editor */}
        <CollectionEditor<WhyChooseItem>
          title="Why Choose Us"
          description="Manage the reasons displayed on the public homepage."
          items={whyChooseItems}
          fields={whyChooseFields}
          onCreate={async (formData) => {
            await api.home.whyChooseUs.create(formData as Omit<WhyChooseItem, "id">)
            await fetchData()
          }}
          onUpdate={async (id, formData) => {
            await api.home.whyChooseUs.update(id, formData as Partial<WhyChooseItem>)
            await fetchData()
          }}
          onDelete={async (id) => {
            await api.home.whyChooseUs.delete(id)
            await fetchData()
          }}
          onReorder={async (items) => {
            await api.home.whyChooseUs.reorder(items)
            await fetchData()
          }}
        />

        {/* STUDENT GROWTH JOURNEY STAGES — Collection Editor */}
        <CollectionEditor<ExperienceStage>
          title="Student Growth Journey Stages"
          description="Manage story stages illustrating student growth on the homepage (Discover → Explore → Learn → Lead → Grow)."
          items={stages}
          fields={stageFields}
          onCreate={async (formData) => {
            await api.experience.createStage(formData as Partial<ExperienceStage>)
            await fetchData()
          }}
          onUpdate={async (id, formData) => {
            await api.experience.updateStage(id, formData as Partial<ExperienceStage>)
            await fetchData()
          }}
          onDelete={async (id) => {
            await api.experience.deleteStage(id)
            await fetchData()
          }}
        />

        {/* TESTIMONIALS — Collection Editor */}
        <CollectionEditor<Testimonial>
          title="Testimonials"
          description="Manage parent and student testimonials displayed on the public homepage."
          items={testimonials}
          fields={testimonialFields}
          onCreate={async (formData) => {
            await api.home.testimonials.create(formData as Omit<Testimonial, "id">)
            await fetchData()
          }}
          onUpdate={async (id, formData) => {
            await api.home.testimonials.update(id, formData as Partial<Testimonial>)
            await fetchData()
          }}
          onDelete={async (id) => {
            await api.home.testimonials.delete(id)
            await fetchData()
          }}
          onReorder={async (items) => {
            await api.home.testimonials.reorder(items)
            await fetchData()
          }}
        />
      </div>
    </div>
  )
}