import type { Request, Response, NextFunction } from "express"
import rateLimit from "express-rate-limit"
import { env } from "../config/env.js"

interface AccountState {
  failures: number
  lastFailure: number
  nextAllowed: number
}

// Instance-local in-memory store for account exponential backoff tracking
class AccountBackoffStore {
  private store = new Map<string, AccountState>()

  private normalizeKey(email?: string): string | null {
    if (!email || typeof email !== "string") return null
    const normalized = email.toLowerCase().trim()
    return normalized ? `account:${normalized}` : null
  }

  recordFailure(email?: string): void {
    const key = this.normalizeKey(email)
    if (!key) return

    const now = Date.now()
    const state = this.store.get(key) || { failures: 0, lastFailure: now, nextAllowed: now }

    // Decay failures if window has passed
    if (now - state.lastFailure > env.RATE_LIMIT_AUTH_WINDOW_MS) {
      state.failures = 0
    }

    state.failures += 1
    state.lastFailure = now

    // Exponential backoff: baseMs * 2^(failures - 1) up to maxMs
    const delayMs = Math.min(
      env.RATE_LIMIT_AUTH_BACKOFF_BASE_MS * Math.pow(2, state.failures - 1),
      env.RATE_LIMIT_AUTH_BACKOFF_MAX_MS
    )
    state.nextAllowed = now + delayMs

    this.store.set(key, state)
  }

  recordSuccess(email?: string): void {
    const key = this.normalizeKey(email)
    if (!key) return
    this.store.delete(key)
  }

  checkBackoff(email?: string): { blocked: boolean; retryAfterSeconds: number } {
    const key = this.normalizeKey(email)
    if (!key) return { blocked: false, retryAfterSeconds: 0 }

    const state = this.store.get(key)
    if (!state) return { blocked: false, retryAfterSeconds: 0 }

    const now = Date.now()

    // Decay if window expired
    if (now - state.lastFailure > env.RATE_LIMIT_AUTH_WINDOW_MS) {
      this.store.delete(key)
      return { blocked: false, retryAfterSeconds: 0 }
    }

    // Check max allowed failures or backoff delay
    if (state.failures >= env.RATE_LIMIT_AUTH_ACCOUNT_MAX || now < state.nextAllowed) {
      const waitMs = Math.max(state.nextAllowed - now, 1000)
      const retryAfterSeconds = Math.ceil(waitMs / 1000)
      return { blocked: true, retryAfterSeconds }
    }

    return { blocked: false, retryAfterSeconds: 0 }
  }
}

const accountBackoffStore = new AccountBackoffStore()

export const recordAuthFailure = (email?: string) => accountBackoffStore.recordFailure(email)
export const recordAuthSuccess = (email?: string) => accountBackoffStore.recordSuccess(email)

// A. STRICT: Auth Per-IP Limiter
export const authIpLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_AUTH_WINDOW_MS,
  limit: env.RATE_LIMIT_AUTH_IP_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many requests. Please try again later.",
  },
  statusCode: 429,
})

// A. STRICT: Auth Per-Account Exponential Backoff Middleware
export const authAccountBackoffMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const { email } = req.body || {}
  const { blocked, retryAfterSeconds } = accountBackoffStore.checkBackoff(email)

  if (blocked) {
    res.setHeader("Retry-After", String(retryAfterSeconds))
    res.status(429).json({
      success: false,
      error: "Too many requests. Please try again later.",
    })
    return
  }

  next()
}

// B. MODERATE: Public Read-Only Content Limiter
export const publicLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_PUBLIC_WINDOW_MS,
  limit: env.RATE_LIMIT_PUBLIC_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many requests. Please try again later.",
  },
  statusCode: 429,
})

// B. STRICT PUBLIC: Inquiry / Contact Form Submission Limiter
export const inquiryLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_INQUIRY_WINDOW_MS,
  limit: env.RATE_LIMIT_INQUIRY_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many requests. Please try again later.",
  },
  statusCode: 429,
})

// C. LOOSER: Authenticated User & Admin Limiter
export const authenticatedLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_AUTHENTICATED_WINDOW_MS,
  limit: env.RATE_LIMIT_AUTHENTICATED_MAX,
  keyGenerator: (req: Request) => (req.user?.userId ? `user:${req.user.userId}` : req.ip || "unknown"),
  validate: { keyGeneratorIpFallback: false },
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many requests. Please try again later.",
  },
  statusCode: 429,
})
