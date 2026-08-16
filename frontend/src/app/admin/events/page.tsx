"use client"

import React, { useEffect, useState, useMemo } from "react"
import { Plus, Pencil, Trash2, Calendar, MapPin, X, AlertCircle, Check } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { DataTable, type Column } from "@/components/ui/DataTable"
import { api } from "@/lib/api"
import { useAuth } from "@/hooks/useAuth"
import type { Event } from "@/types"

interface EventForm {
  title: string
  description: string
  date: string
  venue: string
  image: string
}

const emptyForm: EventForm = {
  title: "",
  description: "",
  date: new Date().toISOString().split("T")[0],
  venue: "",
  image: "",
}

export default function EventsPage() {
  const { role } = useAuth()
  const isAdmin = role === "ADMIN"

  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<EventForm>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const triggerSuccess = (msg: string) => {
    setSuccessMessage(msg)
    setTimeout(() => setSuccessMessage(null), 3000)
  }

  const fetchEvents = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await api.events.getAll()
      setEvents(data)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load events")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const openCreateModal = () => {
    setForm({
      ...emptyForm,
      date: new Date().toISOString().split("T")[0],
    })
    setEditingId(null)
    setShowModal(true)
  }

  const openEditModal = (event: Event) => {
    let formattedDate = ""
    try {
      formattedDate = new Date(event.date).toISOString().split("T")[0]
    } catch {
      formattedDate = event.date
    }

    setForm({
      title: event.title,
      description: event.description,
      date: formattedDate,
      venue: event.venue || "",
      image: event.image || "",
    })
    setEditingId(event.id)
    setShowModal(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)

    try {
      const isoDate = new Date(form.date).toISOString()
      const payload = {
        title: form.title,
        description: form.description,
        date: isoDate,
        venue: form.venue,
        image: form.image,
      }

      if (editingId) {
        await api.events.update(editingId, payload)
        triggerSuccess("Event updated successfully.")
      } else {
        await api.events.create(payload)
        triggerSuccess("Event created successfully.")
      }

      setShowModal(false)
      await fetchEvents()
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to save event")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return
    setError(null)
    try {
      await api.events.delete(id)
      triggerSuccess("Event deleted successfully.")
      await fetchEvents()
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to delete event")
    }
  }

  // Client-side filtering by title or venue
  const filteredEvents = useMemo(() => {
    if (!searchQuery.trim()) return events
    const query = searchQuery.toLowerCase()
    return events.filter(
      (ev) =>
        ev.title.toLowerCase().includes(query) ||
        ev.venue.toLowerCase().includes(query) ||
        ev.description.toLowerCase().includes(query)
    )
  }, [events, searchQuery])

  // Table Columns Definition
  const columns: Column<Event>[] = [
    {
      key: "title",
      header: "Event",
      render: (event) => (
        <div className="flex items-center gap-3">
          {event.image ? (
            <img
              src={event.image}
              alt={event.title}
              className="w-10 h-10 rounded-lg object-cover bg-navy-50 flex-shrink-0 border border-navy-100"
            />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-navy-50 border border-navy-100 flex items-center justify-center flex-shrink-0 text-navy-400">
              <Calendar size={16} />
            </div>
          )}
          <div className="min-w-0">
            <span className="font-semibold text-navy-600 block text-sm truncate">
              {event.title}
            </span>
            <span className="text-xs text-navy-400 line-clamp-1">
              {event.description}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "date",
      header: "Date",
      render: (event) => {
        let dateString = event.date
        try {
          dateString = new Date(event.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })
        } catch {
          // Keep raw string on parse error
        }
        return <span className="text-sm font-medium text-navy-600">{dateString}</span>
      },
    },
    {
      key: "venue",
      header: "Venue",
      className: "hidden md:table-cell",
      render: (event) => (
        <div className="flex items-center gap-1.5 text-sm text-navy-500">
          <MapPin size={12} className="text-navy-300 flex-shrink-0" />
          <span>{event.venue || "TBD"}</span>
        </div>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (event) => (
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => openEditModal(event)}
            className="w-8 h-8 rounded-lg bg-navy-50 flex items-center justify-center hover:bg-navy-100 transition text-navy-600"
            title="Edit Event"
          >
            <Pencil size={12} />
          </button>
          <button
            onClick={() => handleDelete(event.id)}
            className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center hover:bg-red-100 transition text-red-500"
            title="Delete Event"
          >
            <Trash2 size={12} />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-600">Events</h1>
          <p className="text-xs text-navy-400 mt-1">
            Manage school events, celebrations, and calendar activities
          </p>
        </div>
        <Button onClick={openCreateModal}>
          <Plus size={14} /> New Event
        </Button>
      </div>

      {/* Success Alert */}
      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium flex items-center gap-2">
          <Check size={16} />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Error Alert */}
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

      {/* Data Table with Integrated Search */}
      <DataTable
        columns={columns}
        data={filteredEvents}
        keyExtractor={(item) => item.id}
        loading={loading}
        emptyText="No events found."
        search={{
          value: searchQuery,
          onChange: setSearchQuery,
          placeholder: "Search events by title or venue...",
        }}
      />

      {/* Create / Edit Event Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/40 backdrop-blur-sm p-4"
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="w-full max-w-lg p-6 rounded-2xl bg-white shadow-xl border border-navy-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-lg text-navy-600">
                {editingId ? "Edit Event" : "New Event"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-lg bg-navy-50 flex items-center justify-center hover:bg-navy-100 transition text-navy-400"
              >
                <X size={14} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Event Title"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Annual Sports Meet 2025"
              />

              <div>
                <label className="block text-sm font-medium text-navy-600 mb-1.5">
                  Description <span className="text-red-400">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Provide event details, schedule, or guidelines..."
                  className="w-full px-4 py-3 rounded-lg border border-navy-200 bg-navy-50/30 text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition resize-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Event Date"
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
                <Input
                  label="Venue / Location"
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  placeholder="e.g. Main Auditorium"
                />
              </div>

              <Input
                label="Cover Image URL (Optional)"
                type="url"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="https://res.cloudinary.com/..."
              />

              {form.image && (
                <div className="relative rounded-lg overflow-hidden border border-navy-100 h-28 bg-navy-50">
                  <img
                    src={form.image}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      ;(e.target as HTMLElement).style.display = "none"
                    }}
                  />
                </div>
              )}

              <div className="pt-2">
                <Button type="submit" className="w-full" disabled={saving}>
                  {saving ? "Saving..." : editingId ? "Update Event" : "Publish Event"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
