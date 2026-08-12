import { Hero } from "@/features/home/components/Hero"
import { QuickStats } from "@/features/home/components/QuickStats"
import { StudentJourney } from "@/features/experience/components/StudentJourney"
import { PrincipalMessage } from "@/features/home/components/PrincipalMessage"
import { WhyChooseUs } from "@/features/home/components/WhyChooseUs"
import { Testimonials } from "@/features/home/components/Testimonials"
import { AdmissionCTA } from "@/features/home/components/AdmissionCTA"
import { api } from "@/lib/api"
import type { HomeContent, ExperienceStage } from "@/types"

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

async function getStages(): Promise<ExperienceStage[]> {
  try {
    const res = await api.experience.getPublic()
    return res.stages || []
  } catch {
    return []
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
    "Welcome to Greenwood International Academy — an institution where every child is empowered to discover their unique potential and chart their own path to excellence.\n\nOur philosophy rests on the conviction that academic achievement and character development are not parallel tracks but deeply intertwined journeys.",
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

// ── Page ──

export default async function HomePage() {
  const [data, stages] = await Promise.all([
    getHomeData(),
    getStages(),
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

      <QuickStats
        students={data.statStudents}
        faculty={data.statFaculty}
        years={data.statYears}
        passRate={data.statPassRate}
      />

      <StudentJourney stages={stages} />

      <PrincipalMessage
        name={data.principalName}
        title={data.principalTitle}
        message={data.principalMessage}
        image={data.principalImage}
      />

      <WhyChooseUs items={data.whyChooseItems} />

      <Testimonials items={data.testimonials} />

      <AdmissionCTA
        title={data.ctaTitle}
        subtitle={data.ctaSubtitle}
      />
    </>
  )
}