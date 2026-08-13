"use client"

import { useEffect, useState } from "react"
import { Search, Filter, RefreshCw, Check, AlertCircle, X } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { api } from "@/lib/api"
import type { Inquiry } from "@/types"

const statusColors: Record<string, string> = {
  NEW: "bg-gold-500/15 text-gold-700",
  CONTACTED: "bg-blue-50 text-blue-700",
  CLOSED: "bg-green-50 text-green-700",
}

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState("")
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const triggerSuccess = (msg: string) => {
    setSuccessMessage(msg)
    setTimeout(() => setSuccessMessage(null), 3000)
  }

  const fetchInquiries = async (p = page, status = statusFilter) => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.inquiries.getAll({ page: p, limit: 20, status: status || undefined })
      setInquiries(res.items)
      setTotal(res.total)
      setPage(p)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load inquiries")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchInquiries() }, [])

  const updateStatus = async (id: string, status: "NEW" | "CONTACTED" | "CLOSED") => {
    setUpdating(id)
    setError(null)
    try {
      await api.inquiries.updateStatus(id, status)
      triggerSuccess("Status updated successfully.")
      await fetchInquiries()
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to update inquiry status")
    } finally {
      setUpdating(null)
    }
  }

  const filtered = search
    ? inquiries.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()) || i.email.toLowerCase().includes(search.toLowerCase()))
    : inquiries

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-navy-600">Inquiries</h1>
        <Button variant="ghost" onClick={() => fetchInquiries()}><RefreshCw size={14} /> Refresh</Button>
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

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" size={14} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Filter by name or email..." className="pl-9 h-10 pr-4 rounded-lg border border-navy-200 bg-white text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition w-64" />
        </div>
        <div className="flex gap-2">
          {["", "NEW", "CONTACTED", "CLOSED"].map((s) => (
            <button key={s} onClick={() => { setStatusFilter(s); fetchInquiries(1, s) }} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${statusFilter === s ? "bg-navy-600 text-white" : "bg-navy-50 text-navy-500 hover:bg-navy-100"}`}>
              {s || "All"}
            </button>
          ))}
        </div>
        <span className="text-xs text-navy-400">{total} total</span>
      </div>

      {/* Table */}
      {loading ? (
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full mx-auto mt-12" />
      ) : (
        <div className="rounded-xl border border-navy-100 overflow-x-auto shadow-sm">
          <table className="w-full">
            <thead>
              <tr className="bg-navy-50 border-b border-navy-100">
                <th className="px-4 py-3 text-left text-xs font-semibold text-navy-500 uppercase">Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-navy-500 uppercase hidden sm:table-cell">Email</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-navy-500 uppercase hidden md:table-cell">Phone</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-navy-500 uppercase hidden lg:table-cell">Class</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-navy-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-navy-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inq) => (
                <tr key={inq.id} className="border-b border-navy-50 hover:bg-navy-50/30 transition-colors">
                  <td className="px-4 py-3 text-sm text-navy-600 font-medium">{inq.name}</td>
                  <td className="px-4 py-3 text-sm text-navy-400 hidden sm:table-cell">{inq.email}</td>
                  <td className="px-4 py-3 text-sm text-navy-400 hidden md:table-cell">{inq.phone}</td>
                  <td className="px-4 py-3 text-sm text-navy-400 hidden lg:table-cell">{inq.classInterested || "—"}</td>
                  <td className="px-4 py-3"><Badge className={statusColors[inq.status]}>{inq.status}</Badge></td>
                  <td className="px-4 py-3">
                    <select value={inq.status} disabled={updating === inq.id} onChange={(e) => updateStatus(inq.id, e.target.value as any)} className="h-8 px-2 rounded border border-navy-200 bg-white text-navy-600 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500/40 transition">
                      <option value="NEW">New</option>
                      <option value="CONTACTED">Contacted</option>
                      <option value="CLOSED">Closed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="py-8 text-center text-sm text-navy-400">No inquiries found.</div>}
        </div>
      )}

      {/* Pagination */}
      {total > 20 && (
        <div className="flex items-center justify-center gap-4 mt-6">
          <Button variant="ghost" size="sm" disabled={page === 1} onClick={() => fetchInquiries(page - 1)}>Previous</Button>
          <span className="text-sm text-navy-400">Page {page} of {Math.ceil(total / 20)}</span>
          <Button variant="ghost" size="sm" disabled={page >= Math.ceil(total / 20)} onClick={() => fetchInquiries(page + 1)}>Next</Button>
        </div>
      )}
    </div>
  )
}