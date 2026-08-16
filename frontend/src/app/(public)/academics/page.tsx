import { AboutHero } from "@/features/about/components/AboutHero"
import { Programmes } from "@/features/academics/components/Programmes"
import { CurriculumHighlights } from "@/features/academics/components/CurriculumHighlights"
import { Departments } from "@/features/academics/components/Departments"
import { Facilities } from "@/features/academics/components/Facilities"
import { api } from "@/lib/api"
import type { AcademicsContent } from "@/types"

export const dynamic = "force-dynamic"

async function getAcademicsData(): Promise<AcademicsContent> {
  try {
    return await api.academics.get()
  } catch {
    return fallbackAcademics
  }
}

const fallbackAcademics: AcademicsContent = {
  id: "",
  methodologyTitle: "Teaching Methodology",
  methodologyText:
    "Our pedagogy blends constructivist learning with technology integration, ensuring every student receives personalised attention through differentiated instruction and formative assessment.",
  programmes: [
    {
      id: "1",
      title: "Pre-Primary (Nursery – KG)",
      text: "Play-based, Montessori-inspired foundation. Focus on motor skills, phonics, numeracy, and social-emotional learning through structured exploration.",
      ageRange: "Ages 3–5",
      icon: "baby",
      order: 0,
    },
    {
      id: "2",
      title: "Primary (Grade 1 – 5)",
      text: "CBSE framework with integrated EVS, mathematics, language arts, and introductory science. Continuous and comprehensive evaluation (CCE).",
      ageRange: "Ages 6–10",
      icon: "child",
      order: 1,
    },
    {
      id: "3",
      title: "Middle School (Grade 6 – 8)",
      text: "Discipline-specific subjects, STEM projects, second language options (Sanskrit/French/German), and structured co-curricular streams.",
      ageRange: "Ages 11–13",
      icon: "user-graduate",
      order: 2,
    },
    {
      id: "4",
      title: "Senior School (Grade 9 – 12)",
      text: "CBSE & ICSE board prep with Science, Commerce, and Humanities streams. Advanced labs, career counselling, Olympiad coaching, and university placement.",
      ageRange: "Ages 14–17",
      icon: "flask-conical",
      order: 3,
    },
  ],
  departments: [
    {
      id: "1",
      title: "Science",
      headName: "Dr. Ravi Kumar",
      headImage: "https://picsum.photos/seed/dep1/300/300.jpg",
    },
    {
      id: "2",
      title: "Mathematics",
      headName: "Ms. Kavitha Rao",
      headImage: "https://picsum.photos/seed/dep2/300/300.jpg",
    },
    {
      id: "3",
      title: "English",
      headName: "Mr. David Cherian",
      headImage: "https://picsum.photos/seed/dep3/300/300.jpg",
    },
    {
      id: "4",
      title: "Computer Science",
      headName: "Ms. Aditi Banerjee",
      headImage: "https://picsum.photos/seed/dep4/300/300.jpg",
    },
  ],
  facilities: [
    {
      id: "1",
      title: "Smart Classrooms",
      text: "120+ digitally-enabled rooms with interactive panels, AI attendance, and high-speed Wi-Fi.",
      icon: "monitor-smartphone",
      image: "https://picsum.photos/seed/fac1/600/300.jpg",
    },
    {
      id: "2",
      title: "Advanced Laboratories",
      text: "Physics, Chemistry, Biology, and Robotics labs with industry-grade equipment.",
      icon: "flask-conical",
      image: "https://picsum.photos/seed/fac2/600/300.jpg",
    },
    {
      id: "3",
      title: "Central Library",
      text: "30,000+ volumes, digital catalog, quiet study zones, and a dedicated research section.",
      icon: "book-open",
      image: "https://picsum.photos/seed/fac3/600/300.jpg",
    },
    {
      id: "4",
      title: "Olympic Swimming Pool",
      text: "50m heated pool with electronic timing, trained lifeguards, and learn-to-swim areas.",
      icon: "waves",
      image: "https://picsum.photos/seed/fac4/600/300.jpg",
    },
    {
      id: "5",
      title: "Sports Complex",
      text: "Cricket ground, basketball courts, badminton halls, football field, and modern gym.",
      icon: "dumbbell",
      image: "https://picsum.photos/seed/fac5/600/300.jpg",
    },
    {
      id: "6",
      title: "Performing Arts Centre",
      text: "600-seat auditorium, dance studios, music rooms, and a recording studio.",
      icon: "theatre",
      image: "https://picsum.photos/seed/fac6/600/300.jpg",
    },
  ],
  curriculumHighlights: [
    {
      id: "1",
      title: "STEM & Robotics",
      text: "Dedicated robotics lab, coding bootcamps, AI/ML introductory courses, and national-level competition prep.",
      icon: "microchip",
    },
    {
      id: "2",
      title: "Multilingual Programme",
      text: "English + Hindi core, with Sanskrit, French, German, and Spanish as elective options from Grade 6.",
      icon: "language",
    },
    {
      id: "3",
      title: "Performing & Visual Arts",
      text: "Music, dance, drama, and fine arts integrated into the timetable with Trinity & ABRSM exam preparation.",
      icon: "palette",
    },
    {
      id: "4",
      title: "Global Exposure",
      text: "Model UN, exchange programmes with 5 countries, and international student conferences.",
      icon: "earth-asia",
    },
    {
      id: "5",
      title: "Wellness & Counselling",
      text: "In-house psychologists, mindfulness sessions, and a peer-support network for student well-being.",
      icon: "brain",
    },
    {
      id: "6",
      title: "Data-Driven Teaching",
      text: "Adaptive learning platforms, formative assessments, and personalised improvement plans for every student.",
      icon: "chart-line",
    },
  ],
}

export default async function AcademicsPage() {
  const data = await getAcademicsData()

  return (
    <>
      <AboutHero
        title="Academics"
        subtitle="A rigorous, future-ready curriculum designed to unlock every student's potential."
        image="https://picsum.photos/seed/acad-banner/1600/400.jpg"
      />

      <Programmes programmes={data.programmes} />

      <CurriculumHighlights highlights={data.curriculumHighlights} />

      <Departments departments={data.departments} />

      <Facilities facilities={data.facilities} />
    </>
  )
}