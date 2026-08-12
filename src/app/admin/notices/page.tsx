"use client"

import { useEffect, useState } from "react"
import { Plus, Pencil, Trash2, X, AlertCircle, Check } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Badge } from "@/components/ui/Badge"
import { api } from "@/lib/api"
import type { Notice } from "@/types"

const categories = ["GENERAL", "ACADEMIC", "ADMISSION", "EVENT", "URGENT"] as const

interface NoticeForm {
  title: string
  content: string
  category: Notice["category"]
  isPinned: boolean
}

const emptyForm: NoticeForm = { title: "", content: "", category: "GENERAL", isPinned: false }

export default function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<NoticeForm>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const triggerSuccess = (msg: string) => {
    setSuccessMessage(msg)
    setTimeout(() => setSuccessMessage(null), 3000)
  }

  const fetchNotices = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.notices.getAll({ limit: 50 })
      setNotices(res.items)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load notices")
    } finally { setLoading(false) }
  }

  useEffect(() => { fetchNotices() }, [])

  const openCreate = () => { setForm(emptyForm); setEditingId(null); setError(null); setShowForm(true) }
  const openEdit = (n: Notice) => { setForm({ title: n.title, content: n.content, category: n.category, isPinned: n.isPinned }); setEditingId(n.id); setError(null); setShowForm(true) }

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      if (editingId) { await api.notices.update(editingId, form) } else { await api.notices.create(form) }
      setShowForm(false)
      triggerSuccess(editingId ? "Notice updated successfully." : "Notice published successfully.")
      await fetchNotices()
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to save notice")
    } finally { setSaving(false) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this notice?")) return
    setError(null)
    try {
      await api.notices.delete(id)
      triggerSuccess("Notice deleted successfully.")
      await fetchNotices()
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to delete notice")
    }
  }

  const catColors: Record<string, string> = { GENERAL: "bg-navy-50 text-navy-600", ACADEMIC: "bg-gold-50 text-gold-700", ADMISSION: "bg-green-50 text-green-700", EVENT: "bg-blue-50 text-blue-700", URGENT: "bg-red-50 text-red-700" }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-navy-600">Notices</h1>
        <Button onClick={openCreate}><Plus size={14} /> New Notice</Button>
      </div>

      {successMessage && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium flex items-center gap-2">
          <Check size={16} />
          <span>{successMessage}</span>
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

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/40 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <div className="w-full max-w-lg mx-4 p-6 rounded-2xl bg-white shadow-xl border border-navy-100">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-lg text-navy-600">{editingId ? "Edit Notice" : "New Notice"}</h2>
              <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg bg-navy-50 flex items-center justify-center hover:bg-navy-100 transition"><X size={14} className="text-navy-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <Input label="Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              <div><label className="block text-sm font-medium text-navy-600 mb-1.5">Content <span className="text-red-400">*</span></label><textarea required rows={5} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none" /></div>
              <div><label className="block text-sm font-medium text-navy-600 mb-1.5">Category</label><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Notice["category"], })} className="w-full h-12 px-4 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition">{categories.map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
              <label className="flex items-center gap-2 text-sm text-navy-600"><input type="checkbox" checked={form.isPinned} onChange={(e) => setForm({ ...form, isPinned: e.target.checked })} className="rounded" /> Pin this notice</label>
              <Button type="submit" className="w-full" disabled={saving}>{saving ? "Saving..." : editingId ? "Update Notice" : "Publish Notice"}</Button>
            </form>
          </div>
        </div>
      )}

      {/* List */}
      {loading ? <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full mx-auto mt-12" /> : (
        <div className="space-y-3">
          {notices.map((n) => (
            <div key={n.id} className="p-5 rounded-xl bg-white border border-navy-100 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-navy-50 flex flex-col items-center justify-center flex-shrink-0">
                <span className="font-display font-bold text-navy-600 text-sm leading-none">{new Date(n.publishedAt).getDate()}</span>
                <span className="text-[9px] text-navy-400 uppercase">{new Date(n.publishedAt).toLocaleString("en", { month: "short" })}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {n.isPinned && <Pin size={12} className="text-gold-500" />}
                  <h3 className="font-semibold text-navy-600 text-sm">{n.title}</h3>
                </div>
                <p className="text-xs text-navy-400 line-clamp-2">{n.content}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Badge className={catColors[n.category] || ""}>{n.category}</Badge>
                <button onClick={() => openEdit(n)} className="w-8 h-8 rounded-lg bg-navy-50 flex items-center justify-center hover:bg-navy-100 transition"><Pencil size={12} className="text-navy-400" /></button>
                <button onClick={() => handleDelete(n.id)} className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center hover:bg-red-100 transition"><Trash2 size={12} className="text-red-400" /></button>
              </div>
            </div>
          ))}
          {notices.length === 0 && <div className="text-center py-12 text-navy-400 text-sm">No notices yet.</div>}
        </div>
      )}
    </div>
  )
}

function Pin(props: any) { return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 17v5"/><path d="M9 3h6l-1 7h4l-3 7H9l-3-7h4z"/></svg> }