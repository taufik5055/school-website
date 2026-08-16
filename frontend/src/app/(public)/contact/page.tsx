import { AboutHero } from "@/features/about/components/AboutHero"
import { ContactForm } from "@/features/contact/components/ContactForm"
import { ContactInfo } from "@/features/contact/components/ContactInfo"
import { api } from "@/lib/api"
import type { WebsiteSettings } from "@/types"

async function getSettings(): Promise<WebsiteSettings | null> {
  try {
    return await api.settings.get()
  } catch {
    return null
  }
}

export default async function ContactPage() {
  const settings = await getSettings()

  const phone = settings?.phone || "+91 80 2345 6789"
  const email = settings?.email || "info@springfieldacademy.edu"
  const address =
    settings?.address ||
    "42, Academy Lane, Vasant Nagar\nBengaluru, Karnataka 560056"
  const mapUrl = settings?.googleMapsUrl || ""

  const socialLinks = [
    { platform: "facebook", url: settings?.facebookUrl || "" },
    { platform: "instagram", url: settings?.instagramUrl || "" },
    { platform: "twitter", url: settings?.twitterUrl || "" },
    { platform: "youtube", url: settings?.youtubeUrl || "" },
    { platform: "linkedin", url: settings?.linkedinUrl || "" },
  ]

  const officeHours = [
    { label: "Mon – Fri", time: "8:00 AM – 4:30 PM" },
    { label: "Saturday", time: "9:00 AM – 1:00 PM" },
    { label: "Sunday", time: "Closed" },
  ]

  return (
    <>
      <AboutHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out with questions, feedback, or to schedule a campus visit."
        image="https://picsum.photos/seed/contact-banner/1600/400.jpg"
      />

      <div className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <ContactInfo
                phone={phone}
                email={email}
                address={address}
                officeHours={officeHours}
                socialLinks={socialLinks}
                mapUrl={mapUrl}
              />
            </div>
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}