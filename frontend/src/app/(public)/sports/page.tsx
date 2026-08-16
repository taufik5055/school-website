import type { Metadata } from "next"
import { SportsView } from "@/features/sports/components/SportsView"

export const metadata: Metadata = {
  title: "Sports & Athletics | School Website Framework",
  description: "Explore our state-of-the-art sports facilities, athletic programs, professional coaching, and physical education philosophy.",
}

export default function SportsPage() {
  return <SportsView />
}
