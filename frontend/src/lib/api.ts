import type { AuthResponse, HomeContent, AboutContent, AdmissionsContent, AcademicsContent, GalleryAlbum, Notice, Inquiry, InquiryCreate, WebsiteSettings, MediaAsset, PaginatedResponse, User, Event, WhyChooseItem, Testimonial, CoreValue, InfrastructureItem, Achievement, Programme, Department, Facility, CurriculumHighlight, AdmissionStep, RequiredDocument, FeeStructure, AdmissionDate, FAQ, ExperienceStage, ExperienceInterest, SportsContent, SportDiscipline, SportsAchievement, PhilosophyPillar, FacilitiesContent, FacilityItem, EnvironmentHighlight } from "@/types"

function getBaseUrl(): string {
  if (typeof window !== "undefined") {
    return "/api"
  }
  const raw =
    process.env.BACKEND_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000"

  let clean = raw.trim().replace(/\/+$/, "")
  if (!clean.endsWith("/api")) {
    clean = `${clean}/api`
  }
  return clean
}

const BASE = getBaseUrl()

function getHeaders(): HeadersInit {
  const headers: HeadersInit = { "Content-Type": "application/json" }
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token")
    if (token) headers["Authorization"] = `Bearer ${token}`
  }
  return headers
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 5000)
  try {
    const res = await fetch(`${BASE}${path}`, {
      cache: "no-store",
      ...options,
      signal: options?.signal || controller.signal,
      headers: { ...getHeaders(), ...(options?.headers || {}) },
    })
    clearTimeout(timeoutId)
    const contentType = res.headers.get("content-type") || ""
    if (contentType.includes("application/json")) {
      const data = await res.json()
      if (!res.ok) {
        let msg = data.error || data.message || "Request failed"
        if (data.details && typeof data.details === "object" && !msg.includes("(")) {
          const detailStr = Object.entries(data.details)
            .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
            .join("; ")
          if (detailStr) msg = `${msg} (${detailStr})`
        }
        throw new Error(msg)
      }
      return data.data
    } else {
      const text = await res.text()
      if (!res.ok) throw new Error(text || `Request failed with status ${res.status}`)
      return text as unknown as T
    }
  } catch (err) {
    clearTimeout(timeoutId)
    throw err
  }
}

export const api = {
  auth: {
    login: (email: string, password: string) => request<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
    me: () => request<User>("/auth/me"),
  },
  home: {
    get: () => request<HomeContent>("/home"),
    update: (data: Partial<HomeContent>) => request<HomeContent>("/home", { method: "PATCH", body: JSON.stringify(data) }),
    whyChooseUs: {
      create: (data: Omit<WhyChooseItem, "id">) => request<WhyChooseItem>("/home/why-choose-us", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<WhyChooseItem>) => request<WhyChooseItem>(`/home/why-choose-us/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/home/why-choose-us/${id}`, { method: "DELETE" }),
      reorder: (items: { id: string; order: number }[]) => request<void>("/home/why-choose-us-reorder", { method: "PATCH", body: JSON.stringify({ items }) }),
    },
    testimonials: {
      create: (data: Omit<Testimonial, "id">) => request<Testimonial>("/home/testimonials", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<Testimonial>) => request<Testimonial>(`/home/testimonials/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/home/testimonials/${id}`, { method: "DELETE" }),
      reorder: (items: { id: string; order: number }[]) => request<void>("/home/testimonials-reorder", { method: "PATCH", body: JSON.stringify({ items }) }),
    },
  },
  about: {
    get: () => request<AboutContent>("/about"),
    update: (data: Partial<AboutContent>) => request<AboutContent>("/about", { method: "PATCH", body: JSON.stringify(data) }),
    coreValues: {
      create: (data: Omit<CoreValue, "id">) => request<CoreValue>("/about/core-values", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<CoreValue>) => request<CoreValue>(`/about/core-values/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/about/core-values/${id}`, { method: "DELETE" }),
      reorder: (items: { id: string; order: number }[]) => request<void>("/about/core-values-reorder", { method: "PATCH", body: JSON.stringify({ items }) }),
    },
    infrastructure: {
      create: (data: Omit<InfrastructureItem, "id">) => request<InfrastructureItem>("/about/infrastructure", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<InfrastructureItem>) => request<InfrastructureItem>(`/about/infrastructure/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/about/infrastructure/${id}`, { method: "DELETE" }),
    },
    achievements: {
      create: (data: Omit<Achievement, "id">) => request<Achievement>("/about/achievements", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<Achievement>) => request<Achievement>(`/about/achievements/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/about/achievements/${id}`, { method: "DELETE" }),
    },
  },
  admissions: {
    get: () => request<AdmissionsContent>("/admissions"),
    update: (data: Partial<AdmissionsContent>) => request<AdmissionsContent>("/admissions", { method: "PATCH", body: JSON.stringify(data) }),
    steps: {
      create: (data: Omit<AdmissionStep, "id">) => request<AdmissionStep>("/admissions/steps", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<AdmissionStep>) => request<AdmissionStep>(`/admissions/steps/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/admissions/steps/${id}`, { method: "DELETE" }),
      reorder: (items: { id: string; order: number }[]) => request<void>("/admissions/steps-reorder", { method: "PATCH", body: JSON.stringify({ items }) }),
    },
    documents: {
      create: (data: Omit<RequiredDocument, "id">) => request<RequiredDocument>("/admissions/documents", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<RequiredDocument>) => request<RequiredDocument>(`/admissions/documents/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/admissions/documents/${id}`, { method: "DELETE" }),
    },
    fees: {
      create: (data: Omit<FeeStructure, "id">) => request<FeeStructure>("/admissions/fees", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<FeeStructure>) => request<FeeStructure>(`/admissions/fees/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/admissions/fees/${id}`, { method: "DELETE" }),
    },
    dates: {
      create: (data: Omit<AdmissionDate, "id">) => request<AdmissionDate>("/admissions/dates", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<AdmissionDate>) => request<AdmissionDate>(`/admissions/dates/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/admissions/dates/${id}`, { method: "DELETE" }),
    },
    faqs: {
      create: (data: Omit<FAQ, "id">) => request<FAQ>("/admissions/faqs", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<FAQ>) => request<FAQ>(`/admissions/faqs/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/admissions/faqs/${id}`, { method: "DELETE" }),
      reorder: (items: { id: string; order: number }[]) => request<void>("/admissions/faqs-reorder", { method: "PATCH", body: JSON.stringify({ items }) }),
    },
  },
  academics: {
    get: () => request<AcademicsContent>("/academics"),
    update: (data: Partial<AcademicsContent>) => request<AcademicsContent>("/academics", { method: "PATCH", body: JSON.stringify(data) }),
    programmes: {
      create: (data: Omit<Programme, "id">) => request<Programme>("/academics/programmes", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<Programme>) => request<Programme>(`/academics/programmes/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/academics/programmes/${id}`, { method: "DELETE" }),
      reorder: (items: { id: string; order: number }[]) => request<void>("/academics/programmes-reorder", { method: "PATCH", body: JSON.stringify({ items }) }),
    },
    departments: {
      create: (data: Omit<Department, "id">) => request<Department>("/academics/departments", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<Department>) => request<Department>(`/academics/departments/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/academics/departments/${id}`, { method: "DELETE" }),
    },
    facilities: {
      create: (data: Omit<Facility, "id">) => request<Facility>("/academics/facilities", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<Facility>) => request<Facility>(`/academics/facilities/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/academics/facilities/${id}`, { method: "DELETE" }),
    },
    curriculumHighlights: {
      create: (data: Omit<CurriculumHighlight, "id">) => request<CurriculumHighlight>("/academics/curriculum-highlights", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<CurriculumHighlight>) => request<CurriculumHighlight>(`/academics/curriculum-highlights/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/academics/curriculum-highlights/${id}`, { method: "DELETE" }),
    },
  },
  gallery: {
    getAlbums: () => request<GalleryAlbum[]>("/gallery"),
    getAlbum: (id: string) => request<GalleryAlbum>(`/gallery/${id}`),
    createAlbum: (data: Partial<GalleryAlbum>) => request<GalleryAlbum>("/gallery", { method: "POST", body: JSON.stringify(data) }),
    updateAlbum: (id: string, data: Partial<GalleryAlbum>) => request<GalleryAlbum>(`/gallery/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    deleteAlbum: (id: string) => request<void>(`/gallery/${id}`, { method: "DELETE" }),
    addImage: (albumId: string, data: { url: string; alt?: string }) => request<GalleryImage>(`/gallery/${albumId}/images`, { method: "POST", body: JSON.stringify(data) }),
    removeImage: (albumId: string, imageId: string) => request<void>(`/gallery/${albumId}/images/${imageId}`, { method: "DELETE" }),
  },
  notices: {
    getAll: (params?: { page?: number; limit?: number; category?: string }) => {
      const query = new URLSearchParams(params as Record<string, string>).toString()
      return request<PaginatedResponse<Notice>>(`/notices?${query}`)
    },
    getById: (id: string) => request<Notice>(`/notices/${id}`),
    create: (data: Partial<Notice>) => request<Notice>("/notices", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: Partial<Notice>) => request<Notice>(`/notices/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    delete: (id: string) => request<void>(`/notices/${id}`, { method: "DELETE" }),
  },
  inquiries: {
    create: (data: InquiryCreate) => request<Inquiry>("/inquiries", { method: "POST", body: JSON.stringify(data) }),
    getAll: (params?: { page?: number; limit?: number; status?: string }) => {
      const query = new URLSearchParams(params as Record<string, string>).toString()
      return request<PaginatedResponse<Inquiry>>(`/inquiries?${query}`)
    },
    updateStatus: (id: string, status: "NEW" | "CONTACTED" | "CLOSED") => request<Inquiry>(`/inquiries/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
  },
  media: {
    upload: async (file: File, alt?: string) => {
      const formData = new FormData()
      formData.append("file", file)
      if (alt) formData.append("alt", alt)
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null
      const res = await fetch(`${BASE}/media`, { method: "POST", headers: token ? { Authorization: `Bearer ${token}` } : {}, body: formData })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      return data.data as MediaAsset
    },
    getAll: (params?: { page?: number; limit?: number }) => {
      const query = new URLSearchParams(params as Record<string, string>).toString()
      return request<PaginatedResponse<MediaAsset>>(`/media?${query}`)
    },
    delete: (id: string) => request<void>(`/media/${id}`, { method: "DELETE" }),
  },
  settings: {
    get: () => request<WebsiteSettings>("/settings"),
    update: (data: Partial<WebsiteSettings>) => request<WebsiteSettings>("/settings", { method: "PATCH", body: JSON.stringify(data) }),
  },
  users: {
    getAll: () => request<User[]>("/users"),
    create: (data: { email: string; name: string; password: string; role: "ADMIN" | "EDITOR" }) => request<User>("/users", { method: "POST", body: JSON.stringify(data) }),
    delete: (id: string) => request<void>(`/users/${id}`, { method: "DELETE" }),
  },
  events: {
    getAll: () => request<Event[]>("/events"),
    getById: (id: string) => request<Event>(`/events/${id}`),
    create: (data: Omit<Event, "id">) => request<Event>("/events", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: Partial<Event>) => request<Event>(`/events/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    delete: (id: string) => request<void>(`/events/${id}`, { method: "DELETE" }),
  },
  dashboard: {
    getStats: () => request<{ counts: Record<string, number>; recentInquiries: Inquiry[]; latestNotices: Notice[] }>("/dashboard/stats"),
  },
  experience: {
    getPublic: () => request<{ stages: ExperienceStage[]; interests: ExperienceInterest[] }>("/experience"),
    getAdmin: () => request<{ stages: ExperienceStage[]; interests: ExperienceInterest[] }>("/experience/admin"),
    createStage: (data: Partial<ExperienceStage>) => request<ExperienceStage>("/experience/stages", { method: "POST", body: JSON.stringify(data) }),
    updateStage: (id: string, data: Partial<ExperienceStage>) => request<ExperienceStage>(`/experience/stages/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    deleteStage: (id: string) => request<void>(`/experience/stages/${id}`, { method: "DELETE" }),
    createInterest: (data: Partial<ExperienceInterest>) => request<ExperienceInterest>("/experience/interests", { method: "POST", body: JSON.stringify(data) }),
    updateInterest: (id: string, data: Partial<ExperienceInterest>) => request<ExperienceInterest>(`/experience/interests/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    deleteInterest: (id: string) => request<void>(`/experience/interests/${id}`, { method: "DELETE" }),
  },
  sports: {
    get: () => request<SportsContent>("/sports"),
    getAdmin: () => request<SportsContent>("/sports/admin"),
    update: (data: Partial<SportsContent>) => request<SportsContent>("/sports", { method: "PATCH", body: JSON.stringify(data) }),
    disciplines: {
      create: (data: Omit<SportDiscipline, "id">) => request<SportDiscipline>("/sports/disciplines", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<SportDiscipline>) => request<SportDiscipline>(`/sports/disciplines/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/sports/disciplines/${id}`, { method: "DELETE" }),
      reorder: (items: { id: string; order: number }[]) => request<void>("/sports/disciplines-reorder", { method: "PATCH", body: JSON.stringify({ items }) }),
    },
    achievements: {
      create: (data: Omit<SportsAchievement, "id">) => request<SportsAchievement>("/sports/achievements", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<SportsAchievement>) => request<SportsAchievement>(`/sports/achievements/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/sports/achievements/${id}`, { method: "DELETE" }),
      reorder: (items: { id: string; order: number }[]) => request<void>("/sports/achievements-reorder", { method: "PATCH", body: JSON.stringify({ items }) }),
    },
    pillars: {
      create: (data: Omit<PhilosophyPillar, "id">) => request<PhilosophyPillar>("/sports/pillars", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<PhilosophyPillar>) => request<PhilosophyPillar>(`/sports/pillars/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/sports/pillars/${id}`, { method: "DELETE" }),
      reorder: (items: { id: string; order: number }[]) => request<void>("/sports/pillars-reorder", { method: "PATCH", body: JSON.stringify({ items }) }),
    },
  },
  facilities: {
    get: () => request<FacilitiesContent>("/facilities"),
    getAdmin: () => request<FacilitiesContent>("/facilities/admin"),
    update: (data: Partial<FacilitiesContent>) => request<FacilitiesContent>("/facilities", { method: "PATCH", body: JSON.stringify(data) }),
    items: {
      create: (data: Omit<FacilityItem, "id">) => request<FacilityItem>("/facilities/items", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<FacilityItem>) => request<FacilityItem>(`/facilities/items/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/facilities/items/${id}`, { method: "DELETE" }),
      reorder: (items: { id: string; order: number }[]) => request<void>("/facilities/items-reorder", { method: "PATCH", body: JSON.stringify({ items }) }),
    },
    highlights: {
      create: (data: Omit<EnvironmentHighlight, "id">) => request<EnvironmentHighlight>("/facilities/highlights", { method: "POST", body: JSON.stringify(data) }),
      update: (id: string, data: Partial<EnvironmentHighlight>) => request<EnvironmentHighlight>(`/facilities/highlights/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
      delete: (id: string) => request<void>(`/facilities/highlights/${id}`, { method: "DELETE" }),
      reorder: (items: { id: string; order: number }[]) => request<void>("/facilities/highlights-reorder", { method: "PATCH", body: JSON.stringify({ items }) }),
    },
  },
}

import type { GalleryImage } from "@/types"