export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  details?: Record<string, string[]>
}

export interface LoginBody {
  email: string
  password: string
}

export interface CreateInquiryBody {
  name: string
  parentName?: string
  studentName?: string
  email: string
  phone: string
  classInterested?: string
  message?: string
  source?: string
}

export interface UpdateInquiryBody {
  status: "NEW" | "CONTACTED" | "CLOSED"
}