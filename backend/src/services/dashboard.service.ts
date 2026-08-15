import { prisma } from "../config/database.js"

export const dashboardService = {
  async getStats() {
    const [
      inquiries,
      notices,
      albums,
      media,
      events,
      recentInquiries,
      latestNotices,
    ] = await Promise.all([
      prisma.inquiry.count(),
      prisma.notice.count(),
      prisma.galleryAlbum.count(),
      prisma.mediaAsset.count(),
      prisma.event.count(),

      prisma.inquiry.findMany({
        take: 5,
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          status: true,
          createdAt: true,
        },
      }),

      prisma.notice.findMany({
        take: 3,
        orderBy: {
          publishedAt: "desc",
        },
        select: {
          id: true,
          title: true,
          category: true,
          publishedAt: true,
        },
      }),
    ])

    return {
      counts: {
        inquiries,
        notices,
        albums,
        media,
        events,
      },
      recentInquiries,
      latestNotices,
    }
  },
}