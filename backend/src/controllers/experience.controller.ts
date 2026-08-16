import { randomUUID } from "crypto"
import type { Request, Response, NextFunction } from "express"
import { prisma } from "../config/database.js"
import { z } from "zod"
import { validate } from "../middleware/validate.js"
import { idParamSchema, safeUrlSchema } from "../schemas/common.js"

const stageSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  slug: z.string().max(255).optional(),
  description: z.string().min(1, "Description is required").max(5000, "Description is too long"),
  shortDescription: z.string().max(1000).optional(),
  icon: z.string().max(100).optional(),
  image: safeUrlSchema.optional(),
  videoUrl: safeUrlSchema.optional(),
  highlights: z.array(z.string().max(255)).max(20).optional(),
  sourceType: z.string().max(100).optional(),
  sourceReference: z.string().max(255).optional(),
  ctaLabel: z.string().max(100).optional(),
  ctaLink: safeUrlSchema.optional(),
  order: z.number().int().min(0).optional(),
  isPublished: z.boolean().optional(),
}).strict()

const interestSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  slug: z.string().max(255).optional(),
  description: z.string().max(5000).optional(),
  icon: z.string().max(100).optional(),
  image: safeUrlSchema.optional(),
  sourceType: z.string().max(100).optional(),
  sourceReference: z.string().max(255).optional(),
  ctaLabel: z.string().max(100).optional(),
  ctaLink: safeUrlSchema.optional(),
  order: z.number().int().min(0).optional(),
  isPublished: z.boolean().optional(),
}).strict()

const DEFAULT_STAGES = [
  {
    title: "Discover",
    slug: "discover",
    shortDescription: "Curiosity begins with discovering new interests, people and possibilities.",
    description: "Students step into a world designed to ignite curiosity. Through orientation, interactive clubs, and inspiring mentorship, early discovery forms the foundation of lifelong learning.",
    icon: "Sparkles",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800",
    highlights: ["Interactive Orientation Programs", "Foundational STEM & Arts Clubs", "Peer Mentorship & Guidance"],
    sourceType: "ABOUT",
    sourceReference: "/about",
    ctaLabel: "Continue Journey",
    ctaLink: "/experience",
    order: 0,
    isPublished: true,
  },
  {
    title: "Explore",
    slug: "explore",
    shortDescription: "Students explore academics, sports, arts, activities and experiences.",
    description: "Encouraging students to step outside their comfort zones through experiential learning, sports, debate, and creative expression across diverse disciplines.",
    icon: "Compass",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
    highlights: ["Experiential Field Learning", "Multi-discipline Clubs", "Sports & Athletic Coaching"],
    sourceType: "ACADEMICS",
    sourceReference: "/academics",
    ctaLabel: "Continue Journey",
    ctaLink: "/experience",
    order: 1,
    isPublished: true,
  },
  {
    title: "Learn",
    slug: "learn",
    shortDescription: "Exploration becomes structured knowledge, skills and learning.",
    description: "Rigorous academic curriculum integrated with modern technology, practical laboratory sessions, and critical problem-solving skills.",
    icon: "GraduationCap",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800",
    highlights: ["Advanced STEM Laboratories", "Interdisciplinary Curriculum", "Digital Learning Resource Hub"],
    sourceType: "ACADEMICS",
    sourceReference: "/academics",
    ctaLabel: "Continue Journey",
    ctaLink: "/experience",
    order: 2,
    isPublished: true,
  },
  {
    title: "Lead",
    slug: "lead",
    shortDescription: "Students develop confidence, responsibility, collaboration and leadership.",
    description: "Preparing students for global university admissions and leadership opportunities through academic excellence and personal accomplishment.",
    icon: "Trophy",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
    highlights: ["University Entrance Guidance", "National & Global Competitions", "Scholarship & Honor Roll Awards"],
    sourceType: "ABOUT",
    sourceReference: "/about",
    ctaLabel: "Continue Journey",
    ctaLink: "/experience",
    order: 3,
    isPublished: true,
  },
  {
    title: "Grow",
    slug: "grow",
    shortDescription: "Students achieve holistic personal, academic and social growth.",
    description: "Every student achieves personal excellence through a holistic education that balances academics, leadership, sports, and character development.",
    icon: "TrendingUp",
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800",
    highlights: ["Holistic Student Growth", "Global Alumni Success", "Lifelong Values & Excellence"],
    sourceType: "ADMISSIONS",
    sourceReference: "/admissions",
    ctaLabel: "Begin Your Application",
    ctaLink: "/admissions",
    order: 4,
    isPublished: true,
  },
]

const DEFAULT_INTERESTS = [
  {
    title: "Academics",
    slug: "academics",
    description: "Rigorous curriculum, international standards, and innovative teaching methodologies.",
    icon: "BookOpen",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800",
    sourceType: "ACADEMICS",
    sourceReference: "/academics",
    ctaLabel: "Explore Curriculum",
    ctaLink: "/academics",
    order: 0,
    isPublished: true,
  },
  {
    title: "Sports & Athletics",
    slug: "sports",
    description: "State-of-the-art sports facilities, professional coaching, and competitive league tournaments.",
    icon: "Activity",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800",
    sourceType: "SPORTS",
    sourceReference: "/sports",
    ctaLabel: "View Athletics",
    ctaLink: "/sports",
    order: 1,
    isPublished: true,
  },
  {
    title: "Arts & Creativity",
    slug: "arts",
    description: "Visual arts, music performance, drama productions, and creative expression studios.",
    icon: "Palette",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=800",
    sourceType: "GALLERY",
    sourceReference: "/gallery",
    ctaLabel: "Discover Arts",
    ctaLink: "/gallery",
    order: 2,
    isPublished: true,
  },
  {
    title: "Science & Innovation",
    slug: "science",
    description: "Robotics, computer science, biotech labs, and hands-on scientific research.",
    icon: "Cpu",
    image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=800",
    sourceType: "ACADEMICS",
    sourceReference: "/academics",
    ctaLabel: "Explore Innovation",
    ctaLink: "/academics",
    order: 3,
    isPublished: true,
  },
  {
    title: "Leadership & Community",
    slug: "leadership",
    description: "Student council, community outreach, environmental stewardship, and social impact.",
    icon: "Users",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800",
    sourceType: "ABOUT",
    sourceReference: "/about",
    ctaLabel: "Learn More",
    ctaLink: "/about",
    order: 4,
    isPublished: true,
  },
  {
    title: "Campus & Facilities",
    slug: "campus",
    description: "Modern infrastructure, smart classrooms, digital libraries, and secure green campus.",
    icon: "Building2",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800",
    sourceType: "FACILITIES",
    sourceReference: "/facilities",
    ctaLabel: "View Facilities",
    ctaLink: "/facilities",
    order: 5,
    isPublished: true,
  },
]

async function ensureSeedData() {
  const stageCount = await prisma.experienceStage.count()
  if (stageCount === 0) {
    for (const stage of DEFAULT_STAGES) {
      await prisma.experienceStage.create({
        data: {
          id: randomUUID(),
          ...stage,
          updatedAt: new Date(),
        },
      })
    }
  }

  const interestCount = await prisma.experienceInterest.count()
  if (interestCount === 0) {
    for (const interest of DEFAULT_INTERESTS) {
      await prisma.experienceInterest.create({
        data: {
          id: randomUUID(),
          ...interest,
          updatedAt: new Date(),
        },
      })
    }
  }

  await prisma.experienceInterest.updateMany({
    where: {
      slug: "sports",
      OR: [
        { sourceReference: "/academics" },
        { ctaLink: "/academics" },
      ],
    },
    data: { sourceReference: "/sports", ctaLink: "/sports" },
  })

  await prisma.experienceInterest.updateMany({
    where: {
      slug: "campus",
      OR: [
        { sourceReference: "/about" },
        { ctaLink: "/about" },
      ],
    },
    data: { sourceReference: "/facilities", ctaLink: "/facilities" },
  })
}

export const experienceController = {
  getPublic: async (_req: Request, res: Response, next: NextFunction) => {
    try {
      await ensureSeedData()
      const [stages, interests] = await Promise.all([
        prisma.experienceStage.findMany({
          where: { isPublished: true },
          orderBy: { order: "asc" },
        }),
        prisma.experienceInterest.findMany({
          where: { isPublished: true },
          orderBy: { order: "asc" },
        }),
      ])
      res.json({ success: true, data: { stages, interests } })
    } catch (err) {
      next(err)
    }
  },

  getAdmin: async (_req: Request, res: Response, next: NextFunction) => {
    try {
      await ensureSeedData()
      const [stages, interests] = await Promise.all([
        prisma.experienceStage.findMany({ orderBy: { order: "asc" } }),
        prisma.experienceInterest.findMany({ orderBy: { order: "asc" } }),
      ])
      res.json({ success: true, data: { stages, interests } })
    } catch (err) {
      next(err)
    }
  },

  createStage: [
    validate(stageSchema),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const title = req.body.title
        const slug = req.body.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "") || `stage-${Date.now()}`
        const stage = await prisma.experienceStage.create({
          data: {
            id: randomUUID(),
            title,
            slug,
            description: req.body.description,
            shortDescription: req.body.shortDescription || "",
            icon: req.body.icon || "Sparkles",
            image: req.body.image || "",
            videoUrl: req.body.videoUrl || "",
            highlights: req.body.highlights || [],
            sourceType: req.body.sourceType || "CUSTOM",
            sourceReference: req.body.sourceReference || "",
            ctaLabel: req.body.ctaLabel || "Explore",
            ctaLink: req.body.ctaLink || "/academics",
            order: req.body.order ?? 0,
            isPublished: req.body.isPublished ?? true,
            updatedAt: new Date(),
          },
        })
        res.status(201).json({ success: true, data: stage })
      } catch (err) {
        next(err)
      }
    },
  ],

  updateStage: [
    validate({ params: idParamSchema, body: stageSchema.partial() }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const stage = await prisma.experienceStage.update({
          where: { id: req.params.id },
          data: {
            ...req.body,
            updatedAt: new Date(),
          },
        })
        res.json({ success: true, data: stage })
      } catch (err) {
        next(err)
      }
    },
  ],

  deleteStage: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await prisma.experienceStage.delete({ where: { id: req.params.id } })
        res.json({ success: true })
      } catch (err) {
        next(err)
      }
    },
  ],

  createInterest: [
    validate(interestSchema),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const title = req.body.title
        const slug = req.body.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "") || `interest-${Date.now()}`
        const interest = await prisma.experienceInterest.create({
          data: {
            id: randomUUID(),
            title,
            slug,
            description: req.body.description || "",
            icon: req.body.icon || "Compass",
            image: req.body.image || "",
            sourceType: req.body.sourceType || "CUSTOM",
            sourceReference: req.body.sourceReference || "",
            ctaLabel: req.body.ctaLabel || "Explore Category",
            ctaLink: req.body.ctaLink || "/academics",
            order: req.body.order ?? 0,
            isPublished: req.body.isPublished ?? true,
            updatedAt: new Date(),
          },
        })
        res.status(201).json({ success: true, data: interest })
      } catch (err) {
        next(err)
      }
    },
  ],

  updateInterest: [
    validate({ params: idParamSchema, body: interestSchema.partial() }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const interest = await prisma.experienceInterest.update({
          where: { id: req.params.id },
          data: {
            ...req.body,
            updatedAt: new Date(),
          },
        })
        res.json({ success: true, data: interest })
      } catch (err) {
        next(err)
      }
    },
  ],

  deleteInterest: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await prisma.experienceInterest.delete({ where: { id: req.params.id } })
        res.json({ success: true })
      } catch (err) {
        next(err)
      }
    },
  ],
}
