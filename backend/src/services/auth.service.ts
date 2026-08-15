import { randomUUID } from "crypto"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { prisma } from "../config/database.js"
import { env } from "../config/env.js"

export const authService = {
  async login(email: string, password: string) {
    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      throw new Error("Invalid email or password")
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      throw new Error("Invalid email or password")
    }

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
      },
      env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    )

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    }
  },

  async createUser(data: {
    email: string
    name: string
    password: string
    role: "ADMIN" | "EDITOR"
  }) {
    const existingUser = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    })

    if (existingUser) {
      throw new Error("User already exists")
    }

    const hashedPassword = await bcrypt.hash(data.password, 12)

    const user = await prisma.user.create({
      data: { ...data, id: randomUUID(), password: hashedPassword, updatedAt: new Date(), },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    })

    return user
  },
}