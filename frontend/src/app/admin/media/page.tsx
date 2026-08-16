"use client"

import { useEffect, useState, useRef } from "react"
import { Upload, Trash2, Search, AlertCircle, X, Check, RefreshCw, FileImage } from "lucide-react"
import { api } from "@/lib/api"
import type { MediaAsset } from "@/types"

interface UploadQueueItem {
  id: string
  file: File
  status: "waiting" | "uploading" | "uploaded" | "failed"
  error?: string
}

export default function MediaPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState("")
  const [queue, setQueue] = useState<UploadQueueItem[]>([])
  const [isUploadingQueue, setIsUploadingQueue] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const fetchAssets = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.media.getAll({ limit: 60 })
      setAssets(res.items || [])
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to load media assets")
      setAssets([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAssets()
  }, [])

  const handleSelectFiles = (filesList: FileList | null) => {
    if (!filesList || filesList.length === 0) return
    const newItems: UploadQueueItem[] = Array.from(filesList).map((file, idx) => ({
      id: `${Date.now()}-${idx}-${file.name}`,
      file,
      status: "waiting",
    }))
    setQueue((prev) => [...prev, ...newItems])
    if (fileRef.current) fileRef.current.value = ""
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleSelectFiles(e.target.files)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleSelectFiles(e.dataTransfer.files)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const uploadSingleItem = async (item: UploadQueueItem) => {
    setQueue((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, status: "uploading", error: undefined } : i))
    )
    try {
      await api.media.upload(item.file, item.file.name)
      setQueue((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, status: "uploaded" } : i))
      )
    } catch (err) {
      console.error(err)
      const errorMsg = err instanceof Error ? err.message : "Upload failed"
      setQueue((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, status: "failed", error: errorMsg } : i))
      )
    }
  }

  const handleUploadAll = async () => {
    if (isUploadingQueue) return
    setIsUploadingQueue(true)
    setError(null)

    const waitingItems = queue.filter((i) => i.status === "waiting" || i.status === "failed")
    const CONCURRENCY = 2

    for (let i = 0; i < waitingItems.length; i += CONCURRENCY) {
      const batch = waitingItems.slice(i, i + CONCURRENCY)
      await Promise.all(batch.map((item) => uploadSingleItem(item)))
    }

    setIsUploadingQueue(false)
    await fetchAssets()
  }

  const handleRetryItem = async (item: UploadQueueItem) => {
    await uploadSingleItem(item)
    await fetchAssets()
  }

  const handleRemoveQueueItem = (id: string) => {
    setQueue((prev) => prev.filter((i) => i.id !== id))
  }

  const handleClearCompletedQueue = () => {
    setQueue((prev) => prev.filter((i) => i.status !== "uploaded"))
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this asset?")) return
    setError(null)
    try {
      await api.media.delete(id)
      await fetchAssets()
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : "Failed to delete media asset")
    }
  }

  const filtered = search
    ? (assets || []).filter(
        (a) =>
          (a.alt ?? "").toLowerCase().includes(search.toLowerCase()) ||
          (a.publicId ?? "").toLowerCase().includes(search.toLowerCase())
      )
    : assets || []

  const pendingCount = queue.filter((i) => i.status === "waiting" || i.status === "failed").length
  const uploadedCount = queue.filter((i) => i.status === "uploaded").length

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-600">Media Library</h1>
          <p className="text-xs text-navy-400 mt-1">Upload and manage school images and media assets.</p>
        </div>
        <div className="flex gap-3">
          <label
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-600 text-white text-sm font-semibold cursor-pointer hover:bg-navy-700 transition ${
              isUploadingQueue ? "opacity-50 pointer-events-none" : ""
            }`}
          >
            <Upload size={14} /> Bulk Upload Images
            <input ref={fileRef} type="file" accept="image/*" multiple onChange={handleFileChange} className="hidden" />
          </label>
        </div>
      </div>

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

      {/* Drag and Drop Zone & Bulk Upload Queue */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`mb-6 p-6 rounded-2xl border-2 border-dashed transition ${
          isDragging
            ? "border-gold-500 bg-gold-50/20"
            : queue.length > 0
            ? "border-navy-200 bg-navy-50/40"
            : "border-navy-100 bg-white"
        }`}
      >
        {queue.length === 0 ? (
          <div className="text-center py-4">
            <FileImage size={32} className="mx-auto text-navy-300 mb-2" />
            <p className="text-sm font-semibold text-navy-600">Drag & drop multiple images here</p>
            <p className="text-xs text-navy-400 mt-1">or click "Bulk Upload Images" above to select multiple files</p>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-navy-100 pb-3">
              <div>
                <span className="font-display font-bold text-sm text-navy-600">
                  Bulk Upload Queue ({queue.length} selected)
                </span>
                {uploadedCount > 0 && (
                  <span className="text-xs text-emerald-600 font-semibold ml-2">
                    ({uploadedCount} uploaded)
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                {uploadedCount > 0 && (
                  <button
                    onClick={handleClearCompletedQueue}
                    className="text-xs text-navy-400 hover:text-navy-600 transition"
                  >
                    Clear Completed
                  </button>
                )}
                <button
                  onClick={handleUploadAll}
                  disabled={isUploadingQueue || pendingCount === 0}
                  className="px-4 py-1.5 rounded-lg bg-gold-500 text-navy-800 text-xs font-bold hover:bg-gold-600 disabled:opacity-50 transition flex items-center gap-1.5"
                >
                  <Upload size={12} />
                  {isUploadingQueue ? "Uploading..." : `Upload All (${pendingCount})`}
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-56 overflow-y-auto pr-1">
              {queue.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-navy-100 text-xs"
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <FileImage size={16} className="text-navy-400 flex-shrink-0" />
                    <div className="truncate">
                      <p className="font-semibold text-navy-600 truncate">{item.file.name}</p>
                      <p className="text-[10px] text-navy-300">
                        {(item.file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {item.status === "waiting" && (
                      <span className="px-2 py-0.5 rounded-md bg-navy-100 text-navy-500 font-semibold text-[10px]">
                        Waiting
                      </span>
                    )}
                    {item.status === "uploading" && (
                      <span className="px-2 py-0.5 rounded-md bg-gold-500/20 text-gold-700 font-semibold text-[10px] flex items-center gap-1">
                        <RefreshCw size={10} className="animate-spin" /> Uploading
                      </span>
                    )}
                    {item.status === "uploaded" && (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-700 font-semibold text-[10px] flex items-center gap-1">
                        <Check size={10} /> Uploaded
                      </span>
                    )}
                    {item.status === "failed" && (
                      <div className="flex items-center gap-1">
                        <span
                          className="px-2 py-0.5 rounded-md bg-red-500/20 text-red-700 font-semibold text-[10px]"
                          title={item.error}
                        >
                          Failed
                        </span>
                        <button
                          onClick={() => handleRetryItem(item)}
                          className="p-1 text-navy-500 hover:text-navy-700"
                          title="Retry"
                        >
                          <RefreshCw size={10} />
                        </button>
                      </div>
                    )}
                    <button
                      onClick={() => handleRemoveQueueItem(item.id)}
                      className="p-1 text-navy-300 hover:text-red-500"
                    >
                      <X size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" size={14} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name..."
          className="pl-9 h-10 pr-4 rounded-lg border border-navy-200 bg-white text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition w-full"
        />
      </div>

      {loading ? (
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full mx-auto mt-12" />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {filtered.map((asset) => (
            <div
              key={asset.id}
              className="group relative rounded-xl overflow-hidden border border-navy-100 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <img src={asset.url} alt={asset.alt || "Media"} className="w-full h-32 object-cover" />
              <div className="absolute inset-0 bg-navy-600/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  onClick={() => handleDelete(asset.id)}
                  className="w-9 h-9 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 transition"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <div className="p-2">
                <p className="text-xs text-navy-400 truncate">
                  {(asset.publicId || "").split("/").pop() || "Asset"}
                </p>
                <p className="text-[10px] text-navy-300">
                  {asset.format?.toUpperCase()}{" "}
                  {asset.width && `${asset.width}×${asset.height}`}
                </p>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12 text-navy-400 text-sm">
              No media assets found.
            </div>
          )}
        </div>
      )}
    </div>
  )
}