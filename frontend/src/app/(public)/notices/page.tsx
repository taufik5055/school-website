import { AboutHero } from "@/features/about/components/AboutHero"
import { NoticeList } from "@/features/notices/components/NoticeList"
import { api } from "@/lib/api"
import type { Notice, Event } from "@/types"

export const dynamic = "force-dynamic"

async function getNotices(): Promise<Notice[]> {
  try {
    const res = await api.notices.getAll({ limit: 50 })
    return res.items
  } catch {
    return fallbackNotices
  }
}

async function getEvents(): Promise<Event[]> {
  try {
    return await api.events.getAll()
  } catch {
    return []
  }
}

const fallbackNotices: Notice[] = [
  {
    id: "1",
    title: "Annual Day Celebration",
    content:
      "The 72nd Annual Day will be held on February 15, 2025 at the Amphitheatre. All parents are cordially invited. Cultural performances begin at 5:00 PM, followed by the prize distribution ceremony at 7:30 PM. Please RSVP through the parent portal by February 10.",
    category: "EVENT",
    isPinned: true,
    attachment: "",
    publishedAt: "2025-01-25T00:00:00Z",
  },
  {
    id: "2",
    title: "Winter Vacation Schedule",
    content:
      "School will remain closed from December 25 to January 5. Winter assignments are available on the student portal. Reopens January 6, 2025. All students must submit vacation assignments by January 8.",
    category: "GENERAL",
    isPinned: true,
    attachment: "",
    publishedAt: "2024-12-20T00:00:00Z",
  },
  {
    id: "3",
    title: "Parent-Teacher Meeting",
    content:
      "PTM for Grades 6–12 is scheduled on December 21, 9:00 AM – 1:00 PM. Report cards will be distributed. Please book your time slot online through the parent portal to avoid wait times.",
    category: "GENERAL",
    isPinned: false,
    attachment: "",
    publishedAt: "2024-12-15T00:00:00Z",
  },
  {
    id: "4",
    title: "Science Olympiad Results",
    content:
      "Congratulations to our 12 National Science Olympiad qualifiers! Special mention to Aarav Patel (Gold) and Meera Joshi (Silver). Detailed results are available on the academics portal.",
    category: "ACADEMIC",
    isPinned: false,
    attachment: "",
    publishedAt: "2024-12-08T00:00:00Z",
  },
  {
    id: "5",
    title: "Admission Forms Available for 2025-26",
    content:
      "Application forms for the academic year 2025-26 are now available online and at the admissions office. Early bird discount on application fee until January 31. Contact admissions@springfieldacademy.edu for queries.",
    category: "ADMISSION",
    isPinned: false,
    attachment: "",
    publishedAt: "2024-11-15T00:00:00Z",
  },
  {
    id: "6",
    title: "Fee Payment Reminder — Q3",
    content:
      "Q3 fee payment deadline is December 15. Online payment via parent portal or at the accounts office. Late fee of Rs. 200 applies after the deadline. Contact accounts for EMI options.",
    category: "GENERAL",
    isPinned: false,
    attachment: "",
    publishedAt: "2024-12-01T00:00:00Z",
  },
  {
    id: "7",
    title: "Sports Day Selections",
    content:
      "Inter-house Sports Day trials begin December 2. Register with your House Captain by November 30. Events: athletics, basketball, cricket, swimming, and badminton. Selection results by December 8.",
    category: "EVENT",
    isPinned: false,
    attachment: "",
    publishedAt: "2024-11-25T00:00:00Z",
  },
  {
    id: "8",
    title: "Campus Closed — Severe Weather Alert",
    content:
      "Due to the severe cyclone warning issued by IMD, the campus will remain closed on November 20 and 21. Online classes will be conducted for Grades 6–12 via the Microsoft Teams link shared on the portal.",
    category: "URGENT",
    isPinned: true,
    attachment: "",
    publishedAt: "2024-11-19T00:00:00Z",
  },
  {
    id: "9",
    title: "Mid-Term Examination Schedule",
    content:
      "Mid-term examinations for Grades 1–12 will be held from September 16–27. Timetables have been uploaded to the student portal. Students must carry valid ID cards to every exam.",
    category: "ACADEMIC",
    isPinned: false,
    attachment: "",
    publishedAt: "2024-09-01T00:00:00Z",
  },
  {
    id: "10",
    title: "Robotics Lab Inauguration",
    content:
      "The new Advanced Robotics and AI Lab will be inaugurated by Dr. K. Sivan (Chairman, ISRO) on August 15 at 10:00 AM. All students from Grade 6 and above are invited to attend.",
    category: "EVENT",
    isPinned: false,
    attachment: "",
    publishedAt: "2024-08-10T00:00:00Z",
  },
]

export default async function NoticesPage() {
  const [notices, events] = await Promise.all([getNotices(), getEvents()])

  return (
    <>
      <AboutHero
        title="Notice Board"
        subtitle="Stay updated with the latest announcements, events, and important information."
        image="https://picsum.photos/seed/notice-banner/1600/400.jpg"
      />
      <NoticeList notices={notices} events={events} />
    </>
  )
}
