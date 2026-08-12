"use client"

import { useEffect, useState } from "react"
import { Compass, AlertCircle } from "lucide-react"
import { CollectionEditor, FieldConfig } from "@/components/admin/CollectionEditor"
import { api } from "@/lib/api"
import type { ExperienceInterest } from "@/types"

const interestFields: FieldConfig[] = [
  { key: "title", label: "Interest Category Name (e.g. Sports, Arts, Science, Campus)", required: true },
  { key: "description", label: "Short Category Description", type: "textarea", required: true },
  { key: "sourceType", label: "Content Source Type (CUSTOM / ACADEMICS / ABOUT / ADMISSIONS / GALLERY / SPORTS / FACILITIES)", placeholder: "SPORTS", required: false },
  { key: "sourceReference", label: "Target Content URL", placeholder: "/sports", required: false },
  { key: "icon", label: "Icon Name (BookOpen, Activity, Palette, Cpu, Users, Building2)", required: false },
  { key: "image", label: "Image URL", placeholder: "https://...", required: false },
  { key: "ctaLabel", label: "CTA Button Label", placeholder: "Explore Category", required: false },
  { key: "ctaLink", label: "CTA Destination Link", placeholder: "/sports", required: false },
]

export default function AdminStudentsFavouritesPage() {
  const [interests, setInterests] = useState<ExperienceInterest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      const data = await api.experience.getAdmin()
      setInterests(data.interests || [])
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load Students' Favourites CMS data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleCreateInterest = async (data: Record<string, unknown>) => {
    await api.experience.createInterest(data as Partial<ExperienceInterest>)
    await fetchData()
  }

  const handleUpdateInterest = async (id: string, data: Record<string, unknown>) => {
    await api.experience.updateInterest(id, data as Partial<ExperienceInterest>)
    await fetchData()
  }

  const handleDeleteInterest = async (id: string) => {
    await api.experience.deleteInterest(id)
    await fetchData()
  }

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-500" />
      </div>
    )
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600">
            <Compass size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-navy-800">
              Students&apos; Favourites CMS
            </h1>
            <p className="text-sm text-navy-500 mt-0.5">
              Manage interest exploration categories displayed on the public Students&apos; Favourites page.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-700 text-sm">
          <AlertCircle size={18} className="flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <CollectionEditor
        title="Interest Exploration Categories"
        description="Configure interest discovery cards (e.g. Academics → /academics, Sports → /sports, Campus → /facilities)."
        items={interests}
        fields={interestFields}
        onCreate={handleCreateInterest}
        onUpdate={handleUpdateInterest}
        onDelete={handleDeleteInterest}
      />
    </div>
  )
}
