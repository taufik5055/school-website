import { AboutHero } from "@/features/about/components/AboutHero"
import { GalleryGrid } from "@/features/gallery/components/GalleryGrid"
import { api } from "@/lib/api"
import type { GalleryAlbum } from "@/types"

export const dynamic = "force-dynamic"

async function getAlbums(): Promise<GalleryAlbum[]> {
  try {
    const albums = await api.gallery.getAlbums()
    // Fetch images for each album that doesn't have them embedded
    const withImages = await Promise.all(
      albums.map(async (album) => {
        if (album.images && album.images.length > 0) return album
        try {
          return await api.gallery.getAlbum(album.id)
        } catch {
          return album
        }
      })
    )
    return withImages
  } catch {
    return fallbackAlbums
  }
}

const fallbackAlbums: GalleryAlbum[] = [
  {
    id: "1",
    title: "Campus",
    category: "Campus",
    coverImage: "",
    order: 0,
    images: [
      { id: "1", url: "https://picsum.photos/seed/g1/600/400.jpg", alt: "Main Building", order: 0, albumId: "1" },
      { id: "2", url: "https://picsum.photos/seed/g5/600/400.jpg", alt: "Central Library", order: 1, albumId: "1" },
      { id: "3", url: "https://picsum.photos/seed/g9/600/400.jpg", alt: "Botanical Garden", order: 2, albumId: "1" },
    ],
  },
  {
    id: "2",
    title: "Events",
    category: "Events",
    coverImage: "",
    order: 1,
    images: [
      { id: "4", url: "https://picsum.photos/seed/g2/600/400.jpg", alt: "Annual Day 2024", order: 0, albumId: "2" },
      { id: "5", url: "https://picsum.photos/seed/g6/600/400.jpg", alt: "Science Fair", order: 1, albumId: "2" },
    ],
  },
  {
    id: "3",
    title: "Sports",
    category: "Sports",
    coverImage: "",
    order: 2,
    images: [
      { id: "6", url: "https://picsum.photos/seed/g3/600/400.jpg", alt: "Swimming Gala", order: 0, albumId: "3" },
      { id: "7", url: "https://picsum.photos/seed/g7/600/400.jpg", alt: "Cricket Ground", order: 1, albumId: "3" },
    ],
  },
  {
    id: "4",
    title: "Classroom",
    category: "Classroom",
    coverImage: "",
    order: 3,
    images: [
      { id: "8", url: "https://picsum.photos/seed/g4/600/400.jpg", alt: "Smart Classroom", order: 0, albumId: "4" },
      { id: "9", url: "https://picsum.photos/seed/g8/600/400.jpg", alt: "Physics Lab", order: 1, albumId: "4" },
    ],
  },
]

export default async function GalleryPage() {
  const albums = await getAlbums()

  return (
    <>
      <AboutHero
        title="Gallery"
        subtitle="A visual journey through our campus, events, and everyday life."
        image="https://picsum.photos/seed/gallery-banner/1600/400.jpg"
      />
      <GalleryGrid albums={albums} />
    </>
  )
}