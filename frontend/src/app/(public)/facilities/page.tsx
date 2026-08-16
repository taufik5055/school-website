import type { Metadata } from "next"
import { FacilitiesView } from "@/features/facilities/components/FacilitiesView"

export const metadata: Metadata = {
  title: "Campus & Facilities | School Website Framework",
  description: "Explore our modern campus infrastructure, smart classrooms, STEM laboratories, digital library, athletic arenas, and campus safety systems.",
}

export default function FacilitiesPage() {
  return <FacilitiesView />
}
