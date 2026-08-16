import { AboutHero } from "@/features/about/components/AboutHero"
import { History } from "@/features/about/components/History"
import { CoreValues } from "@/features/about/components/CoreValues"
import { Infrastructure } from "@/features/about/components/Infrastructure"
import { Achievements } from "@/features/about/components/Achievements"
import { PrincipalMessage } from "@/features/home/components/PrincipalMessage"
import { api } from "@/lib/api"
import type { AboutContent } from "@/types"

export const dynamic = "force-dynamic"

async function getAboutData(): Promise<AboutContent> {
  try {
    return await api.about.get()
  } catch {
    return fallbackAbout
  }
}

const fallbackAbout: AboutContent = {
  id: "",
  overviewTitle: "About Greenwood International Academy",
  overviewText:
    "A premier institution nurturing academic excellence, holistic development, and future-ready leaders since 1952.",
  historyTitle: "A Legacy of Excellence Since 1952",
  historyText:
    "Founded in 1952 by the visionary educationist Shri Raghavan Iyer, Greenwood International Academy began as a modest school with 45 students and an audacious dream — to create an institution that would rival the best in the world while remaining rooted in Indian values.\n\nOver seven decades, the academy has grown into a 15-acre campus serving 2,400 students from Pre-Primary through Grade 12, with dual-board affiliation (CBSE & ICSE) and a track record of producing national toppers, sports champions, and celebrated alumni across every field.",
  foundedYear: 1952,
  visionTitle: "Our Vision",
  visionText:
    "To be a globally respected centre of learning that cultivates intellectual curiosity, ethical leadership, and a lifelong passion for discovery — empowering every student to thrive in an interconnected world.",
  missionTitle: "Our Mission",
  missionText:
    "To deliver a transformative education through innovative pedagogy, world-class infrastructure, and a nurturing community — developing compassionate, resilient, and responsible citizens who contribute meaningfully to society.",
  principalName: "Dr. Ananya Desai",
  principalTitle: "Principal, Greenwood International Academy",
  principalMessage:
    "Welcome to Greenwood International Academy — an institution where every child is empowered to discover their unique potential and chart their own path to excellence.\n\nOur philosophy rests on the conviction that academic achievement and character development are not parallel tracks but deeply intertwined journeys. In our classrooms, laboratories, sports fields, and community programmes, students learn that true success is measured not just in marks, but in integrity, empathy, and service.\n\nWe are proud of our faculty — among the finest in the country — who bring passion, expertise, and an unwavering commitment to every student's growth.",
  principalImage: "https://picsum.photos/seed/principal/500/620.jpg",
  coreValues: [
    {
      id: "1",
      title: "Integrity",
      text: "Honesty and ethical conduct in every endeavour.",
      icon: "scale-balanced",
      order: 0,
    },
    {
      id: "2",
      title: "Innovation",
      text: "Embracing change and fostering creative thinking.",
      icon: "lightbulb",
      order: 1,
    },
    {
      id: "3",
      title: "Compassion",
      text: "Empathy and service before self.",
      icon: "handshake",
      order: 2,
    },
    {
      id: "4",
      title: "Excellence",
      text: "Relentless pursuit of the highest standards.",
      icon: "bullseye",
      order: 3,
    },
  ],
  achievements: [
    {
      id: "1",
      title: "National Topper in CBSE Class 12",
      text: "Aarav Patel scored 99.8% in the 2024 CBSE board examinations, securing All India Rank 3.",
      year: "2024",
    },
    {
      id: "2",
      title: "International Robotics Olympiad Gold",
      text: "Our robotics team won gold at the IRO in Tokyo, competing against 42 countries.",
      year: "2023",
    },
    {
      id: "3",
      title: "Green Campus Certification",
      text: "Awarded the IGBC Platinum rating for sustainable campus design and zero-waste operations.",
      year: "2022",
    },
    {
      id: "4",
      title: "50+ National Sports Medals",
      text: "Students won 53 medals across athletics, swimming, and cricket at national-level competitions.",
      year: "2023",
    },
    {
      id: "5",
      title: "NAAC A+ Accreditation",
      text: "Received the highest accreditation grade for academic quality and infrastructure standards.",
      year: "2021",
    },
    {
      id: "6",
      title: "Cambridge Partnership Launch",
      text: "Signed an MoU with Cambridge International for dual-board curriculum and teacher exchange.",
      year: "2020",
    },
  ],
  infrastructure: [
    {
      id: "1",
      title: "Smart Classrooms",
      text: "120+ digitally-enabled classrooms with interactive panels, high-speed Wi-Fi, and AI-powered attendance.",
      icon: "monitor-smartphone",
      image: "https://picsum.photos/seed/infra1/600/300.jpg",
    },
    {
      id: "2",
      title: "Advanced Laboratories",
      text: "Physics, Chemistry, Biology, Computer Science, and Robotics labs with industry-grade equipment.",
      icon: "flask-conical",
      image: "https://picsum.photos/seed/infra2/600/300.jpg",
    },
    {
      id: "3",
      title: "Central Library",
      text: "30,000+ volumes, digital catalog, quiet study zones, and a dedicated research section for seniors.",
      icon: "book-open",
      image: "https://picsum.photos/seed/infra3/600/300.jpg",
    },
    {
      id: "4",
      title: "Olympic Swimming Pool",
      text: "50m heated pool with timing systems, trained lifeguards, and separate learn-to-swim areas.",
      icon: "waves",
      image: "https://picsum.photos/seed/infra4/600/300.jpg",
    },
    {
      id: "5",
      title: "Sports Complex",
      text: "Cricket ground, basketball courts, badminton halls, football field, and a modern gymnasium.",
      icon: "dumbbell",
      image: "https://picsum.photos/seed/infra5/600/300.jpg",
    },
    {
      id: "6",
      title: "Performing Arts Centre",
      text: "600-seat auditorium, dance studios, music rooms, and a recording studio for creative expression.",
      icon: "theatre",
      image: "https://picsum.photos/seed/infra6/600/300.jpg",
    },
  ],
}

export default async function AboutPage() {
  const data = await getAboutData()

  return (
    <>
      <AboutHero
        title="About Us"
        subtitle={data.overviewText}
        image="https://picsum.photos/seed/about-banner/1600/400.jpg"
      />

      <PrincipalMessage
        name={data.principalName}
        title={data.principalTitle}
        message={data.principalMessage}
        image={data.principalImage}
      />

      <History
        title={data.historyTitle}
        text={data.historyText}
        foundedYear={data.foundedYear}
        visionTitle={data.visionTitle}
        visionText={data.visionText}
        missionTitle={data.missionTitle}
        missionText={data.missionText}
      />

      <CoreValues values={data.coreValues} />

      <Infrastructure items={data.infrastructure} />

      <Achievements achievements={data.achievements} />
    </>
  )
}