import { PrismaClient } from "@prisma/client"
import { randomUUID } from "crypto"

const prisma = new PrismaClient()

async function main() {
  const existingSettings = await prisma.websiteSettings.findFirst()
  if (!existingSettings) {
    await prisma.websiteSettings.create({
      data: {
        id: randomUUID(),
        schoolName: "Greenwood International Academy",
        tagline: "Empowering Minds, Shaping Futures",
        logo: "/logo.png",
        phone: "+1 (555) 123-4567",
        email: "info@springfield.edu",
        address: "742 Evergreen Terrace, Springfield",
        googleMapsUrl: "https://maps.google.com",
        updatedAt: new Date(),
      },
    })
    console.log("✅ Seeded initial WebsiteSettings record.")
  } else {
    console.log("ℹ️ WebsiteSettings record already exists. Skipping seed.")
  }
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
