"use client"

import React, { useState } from "react"
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, X, Save, AlertCircle, Star, Check } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"

export interface FieldConfig {
  key: string
  label: string
  type?: "text" | "textarea" | "number" | "rating"
  placeholder?: string
  required?: boolean
}

interface CollectionEditorProps<T extends { id: string }> {
  title: string
  description?: string
  items: T[]
  fields: FieldConfig[]
  onCreate: (data: Record<string, unknown>) => Promise<void>
  onUpdate: (id: string, data: Record<string, unknown>) => Promise<void>
  onDelete: (id: string) => Promise<void>
  onReorder?: (items: { id: string; order: number }[]) => Promise<void>
  renderExtra?: (item: T, onChange: (key: string, value: unknown) => void) => React.ReactNode
}

export function CollectionEditor<T extends { id: string }>({
  title,
  description,
  items,
  fields,
  onCreate,
  onUpdate,
  onDelete,
  onReorder,
  renderExtra,
}: CollectionEditorProps<T>) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Record<string, unknown>>({})
  const [isAdding, setIsAdding] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const triggerSuccess = (msg: string) => {
    setSuccessMessage(msg)
    setTimeout(() => setSuccessMessage(null), 3000)
  }

  const resetForm = () => {
    setEditingId(null)
    setIsAdding(false)
    setFormData({})
    setError(null)
  }

  const startAdd = () => {
    const initial: Record<string, unknown> = {}
    fields.forEach(f => {
      if (f.type === "number") initial[f.key] = 0
      else if (f.type === "rating") initial[f.key] = 5
      else initial[f.key] = ""
    })
    initial["order"] = items.length
    setFormData(initial)
    setIsAdding(true)
    setEditingId(null)
    setError(null)
  }

  const startEdit = (item: T) => {
    const data: Record<string, unknown> = {}
    const itemRec = item as Record<string, any>
    fields.forEach(f => { data[f.key] = itemRec[f.key] ?? (f.type === "rating" ? 5 : "") })
    if ("order" in itemRec) data["order"] = itemRec["order"]
    setFormData(data)
    setEditingId(item.id)
    setIsAdding(false)
    setError(null)
  }

  const handleSave = async () => {
    setSaving(true)
    setError(null)
    const actionType = isAdding ? "Created" : "Updated"
    try {
      if (isAdding) {
        await onCreate(formData)
      } else if (editingId) {
        await onUpdate(editingId, formData)
      }
      resetForm()
      triggerSuccess(`${title.replace(/s$/, "")} ${actionType.toLowerCase()} successfully.`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this item?")) return
    setDeletingId(id)
    setError(null)
    try {
      await onDelete(id)
      if (editingId === id) resetForm()
      triggerSuccess(`${title.replace(/s$/, "")} deleted successfully.`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed")
    } finally {
      setDeletingId(null)
    }
  }

  const handleMove = async (index: number, direction: "up" | "down") => {
    if (!onReorder) return
    const target = direction === "up" ? index - 1 : index + 1
    if (target < 0 || target >= items.length) return

    const reordered = items.map((item, i) => {
      let newOrder = i
      if (i === index) newOrder = target
      else if (i === target) newOrder = index
      return { id: item.id, order: newOrder }
    })

    setError(null)
    try {
      await onReorder(reordered)
      triggerSuccess(`${title} reordered successfully.`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Reorder failed")
    }
  }

  const updateFormField = (key: string, value: unknown) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const showForm = isAdding || editingId

  return (
    <div className="p-6 rounded-xl bg-white border border-navy-100 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-navy-50 pb-3">
        <div>
          <h2 className="font-display font-bold text-lg text-navy-600">{title}</h2>
          {description && <p className="text-xs text-navy-400 mt-0.5">{description}</p>}
        </div>
        {!showForm && (
          <Button type="button" variant="secondary" size="sm" onClick={startAdd}>
            <Plus size={14} /> Add {title.replace(/s$/, "")}
          </Button>
        )}
      </div>

      {successMessage && (
        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-emerald-700 text-sm font-medium">
          <Check size={14} />
          <span>{successMessage}</span>
        </div>
      )}

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 flex items-center gap-2 text-red-700 text-sm">
          <AlertCircle size={14} />
          <span>{error}</span>
          <button onClick={() => setError(null)} className="ml-auto text-red-400 hover:text-red-600"><X size={14} /></button>
        </div>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <div className="p-4 rounded-lg bg-navy-50/50 border border-navy-200/60 space-y-3">
          <h3 className="text-sm font-semibold text-navy-700">{isAdding ? "Add New" : "Edit"} {title.replace(/s$/, "")}</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {fields.map(field => (
              <div key={field.key} className={field.type === "textarea" || field.type === "rating" ? "sm:col-span-2" : ""}>
                {field.type === "textarea" ? (
                  <div>
                    <label className="block text-sm font-medium text-navy-600 mb-1">{field.label}</label>
                    <textarea
                      rows={3}
                      value={String(formData[field.key] ?? "")}
                      onChange={(e) => updateFormField(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-white text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none"
                    />
                  </div>
                ) : field.type === "rating" ? (
                  <div>
                    <label className="block text-sm font-medium text-navy-600 mb-1.5">{field.label}</label>
                    <div className="flex items-center gap-3 p-3 rounded-lg border border-navy-200 bg-white">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => {
                          const currentRating = Number(formData[field.key]) || 5
                          const isSelected = star <= currentRating
                          return (
                            <button
                              key={star}
                              type="button"
                              onClick={() => updateFormField(field.key, star)}
                              className="p-1 rounded hover:scale-110 transition-transform focus:outline-none"
                              title={`${star} Star${star > 1 ? "s" : ""}`}
                            >
                              <Star
                                size={22}
                                className={isSelected ? "text-gold-500 fill-gold-500" : "text-navy-200 hover:text-gold-400"}
                              />
                            </button>
                          )
                        })}
                      </div>
                      <span className="text-xs font-semibold text-gold-700 bg-gold-50 px-2.5 py-1 rounded-full border border-gold-200">
                        {Number(formData[field.key]) || 5} / 5 Stars
                      </span>
                    </div>
                  </div>
                ) : (
                  <Input
                    label={field.label}
                    type={field.type === "number" ? "number" : "text"}
                    value={String(formData[field.key] ?? "")}
                    onChange={(e) => updateFormField(field.key, field.type === "number" ? parseInt(e.target.value) || 0 : e.target.value)}
                    placeholder={field.placeholder}
                  />
                )}
              </div>
            ))}
          </div>
          {renderExtra && editingId && (
            <div>{renderExtra(items.find(i => i.id === editingId) as T, updateFormField)}</div>
          )}
          <div className="flex items-center gap-2 pt-1">
            <Button type="button" size="sm" onClick={handleSave} disabled={saving}>
              <Save size={14} /> {saving ? "Saving..." : "Save"}
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={resetForm}>
              <X size={14} /> Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Items List */}
      {items.length === 0 && !showForm ? (
        <div className="p-6 rounded-lg bg-navy-50/30 border border-dashed border-navy-200 text-center text-xs text-navy-400">
          No {title.toLowerCase()} added yet. Click the button above to add one.
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className={`flex items-center justify-between p-3 rounded-lg border transition ${editingId === item.id ? "border-gold-400 bg-gold-50/30" : "border-navy-100 bg-navy-50/20 hover:bg-navy-50/40"}`}
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-navy-700 truncate">
                  {String((item as Record<string, any>)[fields[0]?.key] || item.id)}
                </p>
                {fields[1] && (
                  <p className="text-xs text-navy-400 truncate mt-0.5">
                    {String((item as Record<string, any>)[fields[1].key] || "").slice(0, 80)}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1 flex-shrink-0 ml-3">
                {onReorder && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleMove(idx, "up")}
                      disabled={idx === 0}
                      className="p-1.5 rounded-md border border-navy-200 text-navy-500 hover:bg-navy-100 disabled:opacity-30 disabled:pointer-events-none transition"
                      title="Move Up"
                    >
                      <ArrowUp size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(idx, "down")}
                      disabled={idx === items.length - 1}
                      className="p-1.5 rounded-md border border-navy-200 text-navy-500 hover:bg-navy-100 disabled:opacity-30 disabled:pointer-events-none transition"
                      title="Move Down"
                    >
                      <ArrowDown size={12} />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="p-1.5 rounded-md border border-navy-200 text-navy-500 hover:bg-navy-100 transition"
                  title="Edit"
                >
                  <Pencil size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  disabled={deletingId === item.id}
                  className="p-1.5 rounded-md border border-red-200 text-red-500 hover:bg-red-50 disabled:opacity-50 transition"
                  title="Delete"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
