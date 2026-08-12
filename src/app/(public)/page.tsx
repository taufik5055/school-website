import { Hero } from "@/features/home/components/Hero"
import { WhyChooseUs } from "@/features/home/components/WhyChooseUs"
import { StudentJourney } from "@/features/experience/components/StudentJourney"
import { PrincipalMessage } from "@/features/home/components/PrincipalMessage"
import { QuickStats } from "@/features/home/components/QuickStats"
import { LatestNotices } from "@/features/home/components/LatestNotices"
import { UpcomingEvents } from "@/features/home/components/UpcomingEvents"
import { GalleryPreview } from "@/features/home/components/GalleryPreview"
import { Testimonials } from "@/features/home/components/Testimonials"
import { AdmissionCTA } from "@/features/home/components/AdmissionCTA"
import { api } from "@/lib/api"
import type { HomeContent, Notice, Event, GalleryAlbum, ExperienceStage } from "@/types"

export const dynamic = "force-dynamic"

async function getHomeData(): Promise<HomeContent> {
  try {
    const data = await api.home.get()
    const rawWhyChoose = data?.whyChooseItems || (data as any)?.WhyChooseUsItem || []
    const rawTestimonials = data?.testimonials || (data as any)?.Testimonial || []

    return {
      ...fallbackHome,
      ...data,
      whyChooseItems: rawWhyChoose.length > 0 ? rawWhyChoose : fallbackHome.whyChooseItems,
      testimonials: rawTestimonials.length > 0 ? rawTestimonials : fallbackHome.testimonials,
    }
  } catch {
    return fallbackHome
  }
}

async function getNotices(): Promise<Notice[]> {
  try {
    const res = await api.notices.getAll({ limit: 4 })
    return res.items
  } catch {
    return fallbackNotices
  }
}

async function getEvents(): Promise<Event[]> {
  try {
    return await api.events.getAll()
  } catch {
    return fallbackEvents
  }
}

async function getAlbums(): Promise<GalleryAlbum[]> {
  try {
    return await api.gallery.getAlbums()
  } catch {
    return fallbackAlbums
  }
}

// ── Fallback data ──

const fallbackHome: HomeContent = {
  id: "",
  heroTitle: "Where Excellence\nMeets Character",
  heroSubtitle:
    "Greenwood International Academy nurtures future-ready leaders through a blend of rigorous academics, values-driven education, and world-class facilities.",
  heroCtaText: "Begin Your Journey",
  introTitle: "",
  introText: "",
  principalName: "Dr. Ananya Desai",
  principalTitle: "Principal, Greenwood International Academy",
  principalMessage:
    "Welcome to Greenwood International Academy — an institution where every child is empowered to discover their unique potential and chart their own path to excellence.\n\nOur philosophy rests on the conviction that academic achievement and character development are not parallel tracks but deeply intertwined journeys. In our classrooms, laboratories, sports fields, and community programmes, students learn that true success is measured not just in marks, but in integrity, empathy, and service.\n\nWe are proud of our faculty — among the finest in the country — who bring passion, expertise, and an unwavering commitment to every student's growth.",
  principalImage: "https://picsum.photos/seed/principal/500/620.jpg",
  statStudents: 2400,
  statFaculty: 160,
  statYears: 72,
  statPassRate: "98.7%",
  ctaTitle: "Ready to Give Your Child the Greenwood Advantage?",
  ctaSubtitle:
    "Admissions for 2025-26 are now open. Limited seats available across all grades.",
  whyChooseItems: [
    {
      id: "1",
      title: "Academic Excellence",
      text: "CBSE & ICSE curriculum with advanced STEM labs and personalised mentoring.",
      icon: "book-open",
      order: 0,
    },
    {
      id: "2",
      title: "Holistic Development",
      text: "Sports, arts, community service, and leadership — shaping character alongside intellect.",
      icon: "heart",
      order: 1,
    },
    {
      id: "3",
      title: "World-Class Faculty",
      text: "160+ educators with advanced degrees and a passion for teaching.",
      icon: "chalkboard-user",
      order: 2,
    },
    {
      id: "4",
      title: "Modern Infrastructure",
      text: "Smart classrooms, Olympic-size pool, and 15-acre green campus.",
      icon: "building-columns",
      order: 3,
    },
  ],
  testimonials: [
    {
      id: "1",
      name: "Priya Sharma",
      role: "Parent, Grade 10",
      text: "Greenwood transformed our daughter's confidence. The teachers go above and beyond.",
      image: "https://picsum.photos/seed/parent1/40/40.jpg",
      order: 0,
    },
    {
      id: "2",
      name: "Arjun Mehta",
      role: "Alumni, Batch of 2023",
      text: "The opportunities are unmatched — from robotics Olympiads to musical theatre.",
      image: "https://picsum.photos/seed/student1/40/40.jpg",
      order: 1,
    },
    {
      id: "3",
      name: "Dr. Ravi Kumar",
      role: "HOD, Science",
      text: "Greenwood's commitment to professional development and collaborative culture is refreshing.",
      image: "https://picsum.photos/seed/teacher1/40/40.jpg",
      order: 2,
    },
  ],
}

const fallbackNotices: Notice[] = [
  {
    id: "1",
    title: "Annual Day Celebration",
    content:
      "The 72nd Annual Day will be held on February 15, 2025 at the Amphitheatre. All parents are cordially invited.",
    category: "EVENT",
    isPinned: true,
    attachment: "",
    publishedAt: "2025-01-25T00:00:00Z",
  },
  {
    id: "2",
    title: "Winter Vacation Schedule",
    content:
      "School closed Dec 25 – Jan 5. Winter assignments on the student portal. Reopens January 6.",
    category: "GENERAL",
    isPinned: false,
    attachment: "",
    publishedAt: "2024-12-20T00:00:00Z",
  },
  {
    id: "3",
    title: "Science Olympiad Results",
    content:
      "12 National Science Olympiad qualifiers! Gold: Aarav Patel, Silver: Meera Joshi.",
    category: "ACADEMIC",
    isPinned: false,
    attachment: "",
    publishedAt: "2024-12-08T00:00:00Z",
  },
  {
    id: "4",
    title: "Fee Payment Reminder",
    content: "Q3 fee deadline December 15. Online payment via parent portal.",
    category: "ADMISSION",
    isPinned: false,
    attachment: "",
    publishedAt: "2024-12-01T00:00:00Z",
  },
]

const fallbackEvents: Event[] = [
  {
    id: "1",
    title: "72nd Annual Day",
    description: "Cultural performances, awards ceremony, and chief guest address at the Amphitheatre.",
    date: "2025-02-15T17:00:00Z",
    venue: "Amphitheatre",
    image: "https://picsum.photos/seed/event1/600/300.jpg",
  },
  {
    id: "2",
    title: "Inter-House Sports Day",
    description: "Athletics, basketball, cricket, swimming, and badminton competitions across all houses.",
    date: "2025-02-22T08:00:00Z",
    venue: "Sports Complex",
    image: "https://picsum.photos/seed/event2/600/300.jpg",
  },
  {
    id: "3",
    title: "Open House & Campus Tour",
    description: "Guided campus tour, principal's address, and interactive session with HODs.",
    date: "2025-03-08T10:00:00Z",
    venue: "Main Building",
    image: "https://picsum.photos/seed/event3/600/300.jpg",
  },
]

const fallbackAlbums: GalleryAlbum[] = [
  {
    id: "1",
    title: "Campus",
    category: "campus",
    coverImage: "",
    order: 0,
    images: [
      { id: "1", url: "https://picsum.photos/seed/g1/600/400.jpg", alt: "Main Building", order: 0, albumId: "1" },
      { id: "2", url: "https://picsum.photos/seed/g5/600/400.jpg", alt: "Library", order: 1, albumId: "1" },
      { id: "3", url: "https://picsum.photos/seed/g9/600/400.jpg", alt: "Garden", order: 2, albumId: "1" },
    ],
  },
  {
    id: "2",
    title: "Events",
    category: "events",
    coverImage: "",
    order: 1,
    images: [
      { id: "4", url: "https://picsum.photos/seed/g2/600/400.jpg", alt: "Annual Day", order: 0, albumId: "2" },
      { id: "5", url: "https://picsum.photos/seed/g6/600/400.jpg", alt: "Science Fair", order: 1, albumId: "2" },
    ],
  },
  {
    id: "3",
    title: "Sports",
    category: "sports",
    coverImage: "",
    order: 2,
    images: [
      { id: "6", url: "https://picsum.photos/seed/g3/600/400.jpg", alt: "Swimming", order: 0, albumId: "3" },
      { id: "7", url: "https://picsum.photos/seed/g7/600/400.jpg", alt: "Cricket", order: 1, albumId: "3" },
    ],
  },
]

async function getStages(): Promise<ExperienceStage[]> {
  try {
    const res = await api.experience.getPublic()
    return res.stages || []
  } catch {
    return []
  }
}

// ── Page ──

export default async function HomePage() {
  const [data, stages, notices, events, albums] = await Promise.all([
    getHomeData(),
    getStages(),
    getNotices(),
    getEvents(),
    getAlbums(),
  ])

  return (
    <>
      <Hero
        title={data.heroTitle}
        subtitle={data.heroSubtitle}
        ctaText={data.heroCtaText}
        statLabel="Board Exam Pass Rate — Above national average for 15 years"
        statValue={data.statPassRate}
        heroImage={
          (typeof data.heroImage === "string" && data.heroImage.trim()) ||
          "https://picsum.photos/seed/school-hero/800/600.jpg"
        }
        heroImages={data.heroImages}
      />

      <WhyChooseUs items={data.whyChooseItems} />

      <StudentJourney stages={stages} />

      <PrincipalMessage
        name={data.principalName}
        title={data.principalTitle}
        message={data.principalMessage}
        image={data.principalImage}
      />

      <QuickStats
        students={data.statStudents}
        faculty={data.statFaculty}
        years={data.statYears}
        passRate={data.statPassRate}
      />

      <UpcomingEvents events={events} />

      <LatestNotices notices={notices} />

      <GalleryPreview albums={albums} />

      <Testimonials items={data.testimonials} />

      <AdmissionCTA
        title={data.ctaTitle}
        subtitle={data.ctaSubtitle}
      />
    </>
  )
}