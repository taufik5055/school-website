import { randomUUID } from "crypto"
import { prisma } from "../config/database.js"
import type { CreateInquiryBody, UpdateInquiryBody } from '../types/index.js'

export const inquiriesService = {
  async create(data: CreateInquiryBody) {
    return prisma.inquiry.create({
      data: {
        ...data,
        id: randomUUID(),
        updatedAt: new Date(),
      },
    })
  },

  async findAll(
    page = 1,
    limit = 20,
    status?: "NEW" | "CONTACTED" | "CLOSED"
  ) {
    page = Math.max(1, page)
    limit = Math.max(1, limit)

    const where = status ? { status } : {}

    const [items, total] = await Promise.all([
      prisma.inquiry.findMany({
        where,
        orderBy: {
          createdAt: "desc",
        },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.inquiry.count({
        where,
      }),
    ])

    return {
      items,
      total,
      page,
      limit,
    }
  },

  async findById(id: string) {
    return prisma.inquiry.findUnique({
      where: {
        id,
      },
    })
  },

  async updateStatus(id: string, data: UpdateInquiryBody) {
    const inquiry = await prisma.inquiry.findUnique({
      where: {
        id,
      },
    })

    if (!inquiry) {
      throw new Error("Inquiry not found")
    }

    return prisma.inquiry.update({
      where: {
        id,
      },
      data: {
        status: data.status,
      },
    })
  },

  async countByStatus() {
    const [total, newCount, contacted, closed] = await Promise.all([
      prisma.inquiry.count(),
      prisma.inquiry.count({
        where: {
          status: "NEW",
        },
      }),
      prisma.inquiry.count({
        where: {
          status: "CONTACTED",
        },
      }),
      prisma.inquiry.count({
        where: {
          status: "CLOSED",
        },
      }),
    ])

    return {
      total,
      new: newCount,
      contacted,
      closed,
    }
  },
}