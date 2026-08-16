export interface User {
  id: string
  name: string
  email: string
  role: "ADMIN" | "EDITOR"
}

export interface AuthResponse {
  token: string
  user: User
}

export interface HeroImageItem {
  id: string
  url: string
  alt: string
  order: number
}

export interface HomeContent {
  id: string
  heroTitle: string
  heroSubtitle: string
  heroCtaText: string
  heroImage?: string
  heroImages?: HeroImageItem[]
  introTitle: string
  introText: string
  principalName: string
  principalTitle: string
  principalMessage: string
  principalImage: string
  statStudents: number
  statFaculty: number
  statYears: number
  statPassRate: string
  ctaTitle: string
  ctaSubtitle: string
  whyChooseItems: WhyChooseItem[]
  testimonials: Testimonial[]
}

export interface WhyChooseItem {
  id: string
  title: string
  text: string
  icon: string
  order: number
}

export interface Testimonial {
  id: string
  name: string
  role: string
  text: string
  image: string
  order: number
  rating?: number
}

export interface AboutContent {
  id: string
  overviewTitle: string
  overviewText: string
  historyTitle: string
  historyText: string
  foundedYear: number
  visionTitle: string
  visionText: string
  missionTitle: string
  missionText: string
  principalName: string
  principalTitle: string
  principalMessage: string
  principalImage: string
  coreValues: CoreValue[]
  achievements: Achievement[]
  infrastructure: InfrastructureItem[]
}

export interface CoreValue {
  id: string
  title: string
  text: string
  icon: string
  order: number
}

export interface Achievement {
  id: string
  title: string
  text: string
  year: string
}

export interface InfrastructureItem {
  id: string
  title: string
  text: string
  icon: string
  image: string
}

export interface AdmissionsContent {
  id: string
  processTitle: string
  eligibilityTitle: string
  eligibilityText: string
  documentsTitle: string
  feeTitle: string
  datesTitle: string
  steps: AdmissionStep[]
  requiredDocuments: RequiredDocument[]
  feeStructures: FeeStructure[]
  admissionDates: AdmissionDate[]
  faqs: FAQ[]
}

export interface AdmissionStep {
  id: string
  title: string
  text: string
  order: number
}

export interface RequiredDocument { id: string; title: string }
export interface FeeStructure { id: string; grade: string; annualFee: string }
export interface AdmissionDate { id: string; title: string; date: string }

export interface FAQ {
  id: string
  question: string
  answer: string
  order: number
}

export interface AcademicsContent {
  id: string
  methodologyTitle: string
  methodologyText: string
  programmes: Programme[]
  departments: Department[]
  facilities: Facility[]
  curriculumHighlights: CurriculumHighlight[]
}

export interface Programme { id: string; title: string; text: string; ageRange: string; icon: string; order: number }
export interface Department { id: string; title: string; headName: string; headImage: string }
export interface Facility { id: string; title: string; text: string; icon: string; image: string }
export interface CurriculumHighlight { id: string; title: string; text: string; icon: string }

export interface GalleryAlbum {
  id: string
  title: string
  category: string
  coverImage: string
  order: number
  images?: GalleryImage[]
  _count?: { images: number }
}

export interface GalleryImage { id: string; url: string; alt: string; order: number; albumId: string }

export interface Notice {
  id: string
  title: string
  content: string
  category: "GENERAL" | "ACADEMIC" | "ADMISSION" | "EVENT" | "URGENT"
  isPinned: boolean
  attachment: string
  publishedAt: string
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  venue: string
  image: string
}

export interface Inquiry {
  id: string
  name: string
  parentName: string | null
  studentName: string | null
  email: string
  phone: string
  classInterested: string | null
  message: string | null
  status: "NEW" | "CONTACTED" | "CLOSED"
  source: string
  createdAt: string
}

export interface InquiryCreate {
  name: string
  parentName?: string
  email: string
  phone: string
  classInterested?: string
  message: string
  source?: string
}

export interface WebsiteSettings {
  id: string
  schoolName: string
  tagline: string
  logo: string
  phone: string
  email: string
  address: string
  googleMapsUrl: string
  facebookUrl: string
  instagramUrl: string
  twitterUrl: string
  youtubeUrl: string
  linkedinUrl: string
}

export interface MediaAsset {
  id: string
  url: string
  publicId: string
  alt: string
  width: number | null
  height: number | null
  format: string
  createdAt: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

export interface ExperienceStage {
  id: string
  title: string
  slug: string
  description: string
  shortDescription?: string
  icon?: string
  image?: string
  videoUrl?: string
  highlights?: string[]
  sourceType?: string
  sourceReference?: string
  ctaLabel?: string
  ctaLink?: string
  order: number
  isPublished: boolean
}

export interface ExperienceInterest {
  id: string
  title: string
  slug: string
  description?: string
  icon?: string
  image?: string
  sourceType?: string
  sourceReference?: string
  ctaLabel?: string
  ctaLink?: string
  order: number
  isPublished: boolean
}

export interface SportsContent {
  id: string
  pageTitle: string
  heroEyebrow: string
  heroHeading: string
  heroDescription: string
  heroImage: string
  heroImageAlt: string
  isPublished: boolean
  philosophyTitle: string
  philosophyHeading: string
  philosophyDescription: string
  coachingTitle: string
  coachingDescription: string
  coachingImage: string
  coachingHighlights: string[]
  ctaHeading: string
  ctaDescription: string
  ctaButtonLabel: string
  ctaDestination: string
  ctaEnabled: boolean
  seoTitle: string
  seoDescription: string
  seoOgImage: string
  disciplines: SportDiscipline[]
  achievements: SportsAchievement[]
  philosophyPillars: PhilosophyPillar[]
}

export interface SportDiscipline {
  id: string
  title: string
  description: string
  image: string
  icon: string
  category: string
  order: number
  isActive: boolean
}

export interface SportsAchievement {
  id: string
  title: string
  description: string
  image: string
  year: string
  order: number
  isVisible: boolean
}

export interface PhilosophyPillar {
  id: string
  title: string
  description: string
  icon: string
  order: number
  isActive: boolean
}

export interface FacilitiesContent {
  id: string
  pageTitle: string
  heroEyebrow: string
  heroHeading: string
  heroDescription: string
  heroImage: string
  heroImageAlt: string
  isPublished: boolean
  overviewTitle: string
  overviewHeading: string
  overviewDescription: string
  sustainabilityTitle: string
  sustainabilityDescription: string
  ctaHeading: string
  ctaDescription: string
  ctaButtonLabel: string
  ctaDestination: string
  ctaEnabled: boolean
  seoTitle: string
  seoDescription: string
  seoOgImage: string
  facilityItems: FacilityItem[]
  environmentHighlights: EnvironmentHighlight[]
}

export interface FacilityItem {
  id: string
  title: string
  description: string
  image: string
  icon: string
  category: string
  order: number
  isActive: boolean
}

export interface EnvironmentHighlight {
  id: string
  title: string
  description: string
  icon: string
  order: number
  isVisible: boolean
}