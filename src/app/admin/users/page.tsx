"use client"

import { useEffect, useState } from "react"
import { Plus, Trash2, Shield, X, AlertCircle, Check } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Badge } from "@/components/ui/Badge"
import { api } from "@/lib/api"
import type { User } from "@/types"

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "EDITOR" as "ADMIN" | "EDITOR" })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const triggerSuccess = (msg: string) => {
    setSuccessMessage(msg)
    setTimeout(() => setSuccessMessage(null), 3000)
  }

  const fetchUsers = async () => {
    setLoading(true)
    setError(null)
    try {
      setUsers(await api.users.getAll())
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load users")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchUsers() }, [])

  const openModal = () => {
    setForm({ name: "", email: "", password: "", role: "EDITOR" })
    setFormError(null)
    setShowForm(true)
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setFormError(null)
    try {
      await api.users.create(form)
      setShowForm(false)
      setForm({ name: "", email: "", password: "", role: "EDITOR" })
      triggerSuccess("User created successfully.")
      await fetchUsers()
    } catch (err) {
      console.error(err)
      setFormError(err instanceof Error ? err.message : "Failed to create user")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return
    setError(null)
    try {
      await api.users.delete(id)
      triggerSuccess("User deleted successfully.")
      await fetchUsers()
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to delete user")
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-navy-600">Users</h1>
        <Button onClick={openModal}><Plus size={14} /> Add User</Button>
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

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/40 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <div className="w-full max-w-md mx-4 p-6 rounded-2xl bg-white shadow-xl border border-navy-100">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-lg text-navy-600">Add User</h2>
              <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg bg-navy-50 flex items-center justify-center hover:bg-navy-100 transition"><X size={14} className="text-navy-400" /></button>
            </div>

            {formError && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 flex items-center justify-between text-red-700 text-xs">
                <div className="flex items-center gap-2">
                  <AlertCircle size={14} />
                  <span>{formError}</span>
                </div>
                <button onClick={() => setFormError(null)} className="text-red-400 hover:text-red-600">
                  <X size={12} />
                </button>
              </div>
            )}

            <form onSubmit={handleCreate} className="space-y-4">
              <Input label="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full Name" />
              <Input label="Email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@school.com" />
              <Input label="Password" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Minimum 8 characters" />
              <div>
                <label className="block text-sm font-medium text-navy-600 mb-1.5">Role</label>
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as "ADMIN" | "EDITOR" })} className="w-full h-12 px-4 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition">
                  <option value="ADMIN">Admin</option>
                  <option value="EDITOR">Editor</option>
                </select>
              </div>
              <Button type="submit" className="w-full" disabled={saving}>{saving ? "Creating..." : "Create User"}</Button>
            </form>
          </div>
        </div>
      )}

      {loading ? <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full mx-auto mt-12" /> : (
        <div className="rounded-xl border border-navy-100 overflow-x-auto shadow-sm">
          <table className="w-full">
            <thead><tr className="bg-navy-50 border-b border-navy-100"><th className="px-4 py-3 text-left text-xs font-semibold text-navy-500 uppercase">Name</th><th className="px-4 py-3 text-left text-xs font-semibold text-navy-500 uppercase">Email</th><th className="px-4 py-3 text-left text-xs font-semibold text-navy-500 uppercase">Role</th><th className="px-4 py-3 text-right text-xs font-semibold text-navy-500 uppercase">Actions</th></tr></thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-navy-50 hover:bg-navy-50/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-navy-600">{user.name}</td>
                  <td className="px-4 py-3 text-sm text-navy-400">{user.email}</td>
                  <td className="px-4 py-3"><Badge className={user.role === "ADMIN" ? "bg-navy-50 text-navy-600" : "bg-gold-50 text-gold-700"}><Shield size={10} className="mr-1" />{user.role}</Badge></td>
                  <td className="px-4 py-3 text-right"><Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600" onClick={() => handleDelete(user.id)}><Trash2 size={14} /></Button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && <div className="py-8 text-center text-sm text-navy-400">No users found.</div>}
        </div>
      )}
    </div>
  )
}