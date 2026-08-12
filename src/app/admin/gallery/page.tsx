"use client"

import { useEffect, useState } from "react"
import { Plus, Trash2, Image as ImageIcon, X, Check, UploadCloud, Star, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { api } from "@/lib/api"
import type { GalleryAlbum, GalleryImage, MediaAsset } from "@/types"

export default function GalleryPage() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: "", category: "" })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const triggerSuccess = (msg: string) => {
    setSuccessMessage(msg)
    setTimeout(() => setSuccessMessage(null), 3000)
  }

  // Manage Album Modal state
  const [activeAlbum, setActiveAlbum] = useState<GalleryAlbum | null>(null)
  const [albumImages, setAlbumImages] = useState<GalleryImage[]>([])
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([])
  const [loadingAlbumDetails, setLoadingAlbumDetails] = useState(false)
  const [newImageUrl, setNewImageUrl] = useState("")
  const [newImageAlt, setNewImageAlt] = useState("")
  const [addingImage, setAddingImage] = useState(false)
  const [activeTab, setActiveTab] = useState<"media" | "url">("media")

  const fetchAlbums = async () => {
    setLoading(true)
    setError(null)
    try { setAlbums(await api.gallery.getAlbums()) } catch (err) { console.error(err); setError(err instanceof Error ? err.message : "Failed to load albums") } finally { setLoading(false) }
  }

  useEffect(() => { fetchAlbums() }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try { await api.gallery.createAlbum(form); setShowForm(false); setForm({ title: "", category: "" }); triggerSuccess("Album created successfully."); await fetchAlbums() } catch (err) { console.error(err); setError(err instanceof Error ? err.message : "Failed to create album") } finally { setSaving(false) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this album and all its images?")) return
    setError(null)
    try {
      await api.gallery.deleteAlbum(id)
      triggerSuccess("Album deleted successfully.")
      await fetchAlbums()
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to delete album")
    }
  }

  const handleOpenManage = async (album: GalleryAlbum) => {
    setActiveAlbum(album)
    setLoadingAlbumDetails(true)
    try {
      const [fullAlbum, mediaRes] = await Promise.all([
        api.gallery.getAlbum(album.id),
        api.media.getAll({ limit: 50 }).catch(() => ({ items: [], total: 0, page: 1, limit: 50 }))
      ])
      setAlbumImages(fullAlbum.images || [])
      setMediaAssets(mediaRes.items || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoadingAlbumDetails(false)
    }
  }

  const handleCloseManage = () => {
    setActiveAlbum(null)
    setAlbumImages([])
    setNewImageUrl("")
    setNewImageAlt("")
    fetchAlbums()
  }

  const handleAddImageFromUrl = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeAlbum || !newImageUrl.trim()) return
    setAddingImage(true)
    try {
      const created = await api.gallery.addImage(activeAlbum.id, { url: newImageUrl.trim(), alt: newImageAlt.trim() })
      setAlbumImages((prev) => [...prev, created])
      if (!activeAlbum.coverImage) {
        await api.gallery.updateAlbum(activeAlbum.id, { coverImage: newImageUrl.trim() })
        setActiveAlbum((prev) => prev ? { ...prev, coverImage: newImageUrl.trim() } : null)
      }
      setNewImageUrl("")
      setNewImageAlt("")
      triggerSuccess("Image added to album successfully.")
    } catch (err) {
      console.error(err)
    } finally {
      setAddingImage(false)
    }
  }

  const handleAddMediaAsset = async (asset: MediaAsset) => {
    if (!activeAlbum) return
    setAddingImage(true)
    try {
      const created = await api.gallery.addImage(activeAlbum.id, { url: asset.url, alt: asset.alt || activeAlbum.title })
      setAlbumImages((prev) => [...prev, created])
      if (!activeAlbum.coverImage) {
        await api.gallery.updateAlbum(activeAlbum.id, { coverImage: asset.url })
        setActiveAlbum((prev) => prev ? { ...prev, coverImage: asset.url } : null)
      }
      triggerSuccess("Image added to album successfully.")
    } catch (err) {
      console.error(err)
    } finally {
      setAddingImage(false)
    }
  }

  const handleRemoveImage = async (imageId: string) => {
    if (!activeAlbum) return
    try {
      await api.gallery.removeImage(activeAlbum.id, imageId)
      setAlbumImages((prev) => prev.filter((img) => img.id !== imageId))
      triggerSuccess("Image removed from album successfully.")
    } catch (err) {
      console.error(err)
    }
  }

  const handleSetCover = async (url: string) => {
    if (!activeAlbum) return
    try {
      await api.gallery.updateAlbum(activeAlbum.id, { coverImage: url })
      setActiveAlbum((prev) => prev ? { ...prev, coverImage: url } : null)
      triggerSuccess("Album cover updated successfully.")
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-navy-600">Gallery</h1>
        <Button onClick={() => setShowForm(true)}><Plus size={14} /> New Album</Button>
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
              <h2 className="font-display font-bold text-lg text-navy-600">New Album</h2>
              <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg bg-navy-50 flex items-center justify-center hover:bg-navy-100 transition"><X size={14} className="text-navy-400" /></button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <Input label="Album Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Annual Day 2025" />
              <Input label="Category" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="e.g. Events, Campus, Sports" />
              <Button type="submit" className="w-full" disabled={saving}>{saving ? "Creating..." : "Create Album"}</Button>
            </form>
          </div>
        </div>
      )}

      {/* Manage Album Modal */}
      {activeAlbum && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/50 backdrop-blur-sm p-4" onClick={(e) => e.target === e.currentTarget && handleCloseManage()}>
          <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-navy-100 overflow-hidden">
            {/* Modal Header */}
            <div className="p-6 border-b border-navy-100 flex items-center justify-between bg-navy-50/50">
              <div>
                <h2 className="font-display font-bold text-xl text-navy-600">{activeAlbum.title}</h2>
                <p className="text-xs text-navy-400 mt-0.5">{activeAlbum.category} · {albumImages.length} photos in album</p>
              </div>
              <button onClick={handleCloseManage} className="w-8 h-8 rounded-lg bg-white flex items-center justify-center hover:bg-navy-100 transition shadow-sm">
                <X size={16} className="text-navy-500" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {loadingAlbumDetails ? (
                <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full mx-auto my-12" />
              ) : (
                <>
                  {/* Current Album Images Grid */}
                  <div>
                    <h3 className="font-display font-bold text-sm text-navy-600 mb-3 flex items-center gap-2">
                      Album Images ({albumImages.length})
                    </h3>
                    {albumImages.length === 0 ? (
                      <div className="p-6 rounded-xl border border-dashed border-navy-200 text-center text-navy-400 text-sm">
                        No images added to this album yet. Select from Cloudinary media or enter an image URL below.
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {albumImages.map((img) => (
                          <div key={img.id} className="relative group rounded-xl overflow-hidden border border-navy-100 shadow-sm bg-navy-50">
                            <img src={img.url} alt={img.alt || activeAlbum.title} className="w-full h-32 object-cover" />
                            {activeAlbum.coverImage === img.url && (
                              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-gold-500 text-navy-800 text-[10px] font-bold shadow-sm flex items-center gap-1">
                                <Star size={10} /> Cover
                              </span>
                            )}
                            <div className="absolute inset-0 bg-navy-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                              {activeAlbum.coverImage !== img.url && (
                                <button
                                  onClick={() => handleSetCover(img.url)}
                                  className="p-1.5 rounded-lg bg-white/90 text-navy-600 hover:bg-white text-xs font-semibold shadow transition flex items-center gap-1"
                                  title="Set as Cover Image"
                                >
                                  <Star size={12} className="text-gold-500" />
                                </button>
                              )}
                              <button
                                onClick={() => handleRemoveImage(img.id)}
                                className="p-1.5 rounded-lg bg-red-500 text-white hover:bg-red-600 text-xs font-semibold shadow transition"
                                title="Remove from Album"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Add Images Section */}
                  <div className="border-t border-navy-100 pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-display font-bold text-sm text-navy-600">Add Images to Album</h3>
                      <div className="flex gap-2 p-1 bg-navy-50 rounded-lg">
                        <button
                          onClick={() => setActiveTab("media")}
                          className={`px-3 py-1 text-xs font-semibold rounded-md transition ${activeTab === "media" ? "bg-white text-navy-600 shadow-sm" : "text-navy-400 hover:text-navy-600"}`}
                        >
                          From Media Library
                        </button>
                        <button
                          onClick={() => setActiveTab("url")}
                          className={`px-3 py-1 text-xs font-semibold rounded-md transition ${activeTab === "url" ? "bg-white text-navy-600 shadow-sm" : "text-navy-400 hover:text-navy-600"}`}
                        >
                          From Custom URL
                        </button>
                      </div>
                    </div>

                    {activeTab === "media" ? (
                      <div>
                        {mediaAssets.length === 0 ? (
                          <div className="p-6 rounded-xl bg-navy-50 text-center text-navy-400 text-xs">
                            No uploaded media found in Media Library. Upload images in the Admin → Media tab first.
                          </div>
                        ) : (
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 max-h-48 overflow-y-auto p-1">
                            {mediaAssets.map((asset) => {
                              const isAlreadyAdded = albumImages.some((img) => img.url === asset.url)
                              return (
                                <button
                                  key={asset.id}
                                  onClick={() => !isAlreadyAdded && handleAddMediaAsset(asset)}
                                  disabled={isAlreadyAdded || addingImage}
                                  className={`relative group rounded-lg overflow-hidden border transition text-left ${
                                    isAlreadyAdded ? "border-gold-500 opacity-60 cursor-not-allowed" : "border-navy-100 hover:border-navy-400 hover:shadow-md"
                                  }`}
                                >
                                  <img src={asset.url} alt={asset.alt || "Media asset"} className="w-full h-20 object-cover" />
                                  {isAlreadyAdded ? (
                                    <div className="absolute inset-0 bg-navy-900/40 flex items-center justify-center">
                                      <Check size={16} className="text-gold-500 font-bold" />
                                    </div>
                                  ) : (
                                    <div className="absolute inset-0 bg-navy-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                      <Plus size={16} className="text-white" />
                                    </div>
                                  )}
                                </button>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    ) : (
                      <form onSubmit={handleAddImageFromUrl} className="flex flex-col sm:flex-row gap-3">
                        <Input
                          placeholder="Image URL (e.g. https://res.cloudinary.com/...)"
                          value={newImageUrl}
                          onChange={(e) => setNewImageUrl(e.target.value)}
                          required
                          className="flex-1"
                        />
                        <Input
                          placeholder="Alt description (optional)"
                          value={newImageAlt}
                          onChange={(e) => setNewImageAlt(e.target.value)}
                          className="sm:w-48"
                        />
                        <Button type="submit" disabled={addingImage || !newImageUrl.trim()}>
                          {addingImage ? "Adding..." : "Add to Album"}
                        </Button>
                      </form>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-navy-100 bg-navy-50/50 flex justify-end">
              <Button variant="secondary" onClick={handleCloseManage}>Done</Button>
            </div>
          </div>
        </div>
      )}

      {loading ? <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full mx-auto mt-12" /> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {albums.map((album) => (
            <div key={album.id} className="p-5 rounded-xl bg-white border border-navy-100 shadow-sm hover:shadow-md transition-shadow">
              {album.coverImage ? <img src={album.coverImage} alt={album.title} className="w-full h-40 object-cover rounded-lg mb-4" /> : <div className="w-full h-40 bg-navy-50 rounded-lg mb-4 flex items-center justify-center"><ImageIcon className="text-navy-200" size={32} /></div>}
              <h3 className="font-display font-bold text-navy-600 mb-1">{album.title}</h3>
              <p className="text-xs text-navy-400 mb-3">{album.category} · {(album._count?.images ?? album.images?.length ?? 0)} images</p>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" className="text-xs" onClick={() => handleOpenManage(album)}>Manage</Button>
                <Button variant="ghost" size="sm" className="text-xs text-red-500 hover:text-red-600" onClick={() => handleDelete(album.id)}><Trash2 size={12} /> Delete</Button>
              </div>
            </div>
          ))}
          {albums.length === 0 && <div className="col-span-full text-center py-12 text-navy-400 text-sm">No albums yet. Create your first album.</div>}
        </div>
      )}
    </div>
  )
}