import { AboutHero } from "@/features/about/components/AboutHero"
import { AdmissionSteps } from "@/features/admissions/components/AdmissionSteps"
import { AdmissionForm } from "@/features/admissions/components/AdmissionForm"
import { FAQ } from "@/features/admissions/components/FAQ"
import { FeeInfo } from "@/features/admissions/components/FeeInfo"
import { api } from "@/lib/api"
import type { AdmissionsContent } from "@/types"

export const dynamic = "force-dynamic"

async function getAdmissionsData(): Promise<AdmissionsContent> {
  try {
    return await api.admissions.get()
  } catch {
    return fallbackAdmissions
  }
}

const fallbackAdmissions: AdmissionsContent = {
  id: "",
  processTitle: "3 Simple Steps",
  eligibilityTitle: "Eligibility",
  eligibilityText:
    "Nursery: 3+ years by June 1. LKG: 4+ years. UKG: 5+ years. Grade 1: 6+ years. For Grades 2–12, age is assessed based on previous grade completion. Transfer certificate from the previous school is mandatory for mid-session admissions.",
  documentsTitle: "Required Documents",
  feeTitle: "Fee Structure (2025-26)",
  datesTitle: "Key Dates",
  steps: [
    {
      id: "1",
      title: "Submit Application",
      text: "Fill out the online form with student and parent details. Application fee: Rs. 500.",
      order: 0,
    },
    {
      id: "2",
      title: "Entrance Assessment",
      text: "Age-appropriate evaluation + parent interaction. Scheduled within 2 weeks of application.",
      order: 1,
    },
    {
      id: "3",
      title: "Confirmation & Enrollment",
      text: "Offer letter within 5 working days. Complete enrollment with documents and fee payment.",
      order: 2,
    },
  ],
  requiredDocuments: [
    { id: "1", title: "Birth Certificate (original + photocopy)" },
    { id: "2", title: "Aadhaar Card of student and parents" },
    { id: "3", title: "Transfer Certificate from previous school" },
    { id: "4", title: "Report card of last 2 academic years" },
    { id: "5", title: "Passport-size photographs (4)" },
    { id: "6", title: "Parent ID proof (PAN / Passport)" },
    { id: "7", title: "Address proof (Utility bill / Rental agreement)" },
    { id: "8", title: "Medical fitness certificate" },
  ],
  feeStructures: [
    { id: "1", grade: "Nursery – UKG", annualFee: "₹ 1,20,000" },
    { id: "2", grade: "Grade 1 – 5", annualFee: "₹ 1,80,000" },
    { id: "3", grade: "Grade 6 – 8", annualFee: "₹ 2,20,000" },
    { id: "4", grade: "Grade 9 – 10", annualFee: "₹ 2,50,000" },
    { id: "5", grade: "Grade 11 – 12 (Science)", annualFee: "₹ 2,80,000" },
    { id: "6", grade: "Grade 11 – 12 (Commerce)", annualFee: "₹ 2,60,000" },
    { id: "7", grade: "Grade 11 – 12 (Humanities)", annualFee: "₹ 2,40,000" },
  ],
  admissionDates: [
    { id: "1", title: "Application Window Opens", date: "November 1, 2024" },
    { id: "2", title: "Last Date for Application", date: "March 31, 2025" },
    { id: "3", title: "Entrance Assessments", date: "April 10–20, 2025" },
    { id: "4", title: "Results & Offer Letters", date: "April 28, 2025" },
    { id: "5", title: "Enrollment Deadline", date: "May 15, 2025" },
    { id: "6", title: "Academic Session Begins", date: "June 2, 2025" },
  ],
  faqs: [
    {
      id: "1",
      question: "What is the admission age criteria?",
      answer:
        "Nursery: 3+ years by June 1. LKG: 4+ years. UKG: 5+ years. Grade 1: 6+ years. For Grades 2–12, age is assessed based on the previous grade completion.",
      order: 0,
    },
    {
      id: "2",
      question: "Is transportation available?",
      answer:
        "Yes, we operate a fleet of 28 GPS-tracked AC buses covering a 15 km radius. Routes are optimised annually. Bus fee is separate and varies by zone (₹ 24,000 – ₹ 48,000/year).",
      order: 1,
    },
    {
      id: "3",
      question: "What co-curricular activities are offered?",
      answer:
        "40+ activities including robotics, classical dance, music (Hindustani & Western), theatre, basketball, swimming, cricket, badminton, chess, art, pottery, and Model UN.",
      order: 2,
    },
    {
      id: "4",
      question: "What is the fee payment schedule?",
      answer:
        "Fees can be paid annually or in three quarterly instalments (April, July, October). Online payment via parent portal, UPI, or bank transfer. Late fee of Rs. 200/quarter applies after the deadline.",
      order: 3,
    },
    {
      id: "5",
      question: "Is there a sibling discount?",
      answer:
        "Yes. A 10% tuition fee concession is offered for the second child and 15% for the third child enrolled concurrently.",
      order: 4,
    },
    {
      id: "6",
      question: "Can I visit the campus before applying?",
      answer:
        "Absolutely. We conduct guided campus tours every Saturday between 10 AM – 1 PM. Prior registration via the website or front office is recommended.",
      order: 5,
    },
  ],
}

export default async function AdmissionsPage() {
  const data = await getAdmissionsData()

  return (
    <>
      <AboutHero
        title="Admissions"
        subtitle="Join the Greenwood family. Admissions for 2025-26 are now open."
        image="https://picsum.photos/seed/admin-banner/1600/400.jpg"
      />

      <div className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <AdmissionSteps
                steps={data.steps}
                requiredDocuments={data.requiredDocuments}
                admissionDates={data.admissionDates}
                processTitle={data.processTitle}
                documentsTitle={data.documentsTitle}
                datesTitle={data.datesTitle}
              />
            </div>
            <div className="lg:col-span-3">
              <AdmissionForm />
            </div>
          </div>
        </div>
      </div>

      <FeeInfo
        feeStructures={data.feeStructures}
        eligibilityText={data.eligibilityText}
        feeTitle={data.feeTitle}
      />

      <FAQ faqs={data.faqs} />
    </>
  )
}