import type { Request, Response } from "express"
import { dashboardService } from "../services/dashboard.service.js"

export const dashboardController = {
  getStats: async (_req: Request, res: Response) => {
    const stats = await dashboardService.getStats()
    res.json({ success: true, data: stats })
  },
}