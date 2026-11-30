import axios from 'axios'
import type { User, ProfileFormData, Week, WeekDetail, WorklogWithRelations, WorklogFormData, WorklogFilters, Reference, ReferenceFilters, ReferenceFormData, Project, DashboardStats, WeeklyHoursData, CategoryDistributionData, ConsistencyData } from '@/types'
import staticWeeksData from '@/store/staticWeeksData.json'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 5000,
})

// Safely intercept responses: if HTML returned (e.g. from SPA rewrite), treat as fallback trigger
api.interceptors.response.use(
  (response) => {
    if (typeof response.data === 'string' && response.data.trim().startsWith('<')) {
      return Promise.reject(new Error('Static SPA rewrite detected, using local mock data'))
    }
    return response
  },
  (error) => {
    return Promise.reject(error)
  }
)

export default api

export const DEFAULT_USER: User = {
  id: 'user-1',
  fullName: 'Nguyễn Phạm Tuấn Anh',
  studentId: 'SE196692',
  phone: '0912345678',
  email: 'nguyenphamtuananh2402@gmail.com',
  university: 'FPT University Ho Chi Minh',
  major: 'Information Assurance',
  company: 'Amazon Web Services Viet Nam Company Limited',
  position: 'Workforce Bootcamp - First Cloud AI Journey',
  internshipStartDate: '2026-09-14',
  internshipEndDate: '2026-12-04',
  class: 'SE196692',
  avatar: '/images/avatar.jpg',
  createdAt: '2026-09-14T08:00:00Z',
  updatedAt: '2026-11-30T20:00:00Z',
}

// ──────────────────────────────────────────────────────────────────
// Profile Service (Self-healing with Local Fallback)
// ──────────────────────────────────────────────────────────────────
export const profileApi = {
  get: async (): Promise<User> => {
    try {
      const res = await api.get<{ success: boolean; data: User }>('/profile')
      if (res.data?.success && res.data?.data) return res.data.data
      return DEFAULT_USER
    } catch {
      return DEFAULT_USER
    }
  },
  update: async (data: Partial<ProfileFormData>): Promise<User> => {
    try {
      const res = await api.put<{ success: boolean; data: User }>('/profile', data)
      if (res.data?.success && res.data?.data) return res.data.data
      return { ...DEFAULT_USER, ...data }
    } catch {
      return { ...DEFAULT_USER, ...data }
    }
  },
  uploadAvatar: async (avatar: string): Promise<User> => {
    try {
      const res = await api.post<{ success: boolean; data: User }>('/profile/avatar', { avatar })
      if (res.data?.success && res.data?.data) return res.data.data
      return { ...DEFAULT_USER, avatar }
    } catch {
      return { ...DEFAULT_USER, avatar }
    }
  },
}

// ──────────────────────────────────────────────────────────────────
// Week Service (12 Weeks Full Static Fallback)
// ──────────────────────────────────────────────────────────────────
export const weekApi = {
  getAll: async (): Promise<Week[]> => {
    try {
      const res = await api.get<{ success: boolean; data: Week[] }>('/weeks')
      if (res.data?.success && Array.isArray(res.data?.data)) return res.data.data
      return staticWeeksData as unknown as Week[]
    } catch {
      return staticWeeksData as unknown as Week[]
    }
  },
  getById: async (id: string): Promise<Week> => {
    try {
      const res = await api.get<{ success: boolean; data: Week }>(`/weeks/${id}`)
      if (res.data?.success && res.data?.data) return res.data.data
      const found = (staticWeeksData as unknown as Week[]).find(w => w.id === id || String(w.weekNumber) === String(id))
      return found || (staticWeeksData[0] as unknown as Week)
    } catch {
      const found = (staticWeeksData as unknown as Week[]).find(w => w.id === id || String(w.weekNumber) === String(id))
      return found || (staticWeeksData[0] as unknown as Week)
    }
  },
  getDetail: async (id: string): Promise<WeekDetail> => {
    try {
      const res = await api.get<{ success: boolean; data: WeekDetail }>(`/weeks/${id}/detail`)
      if (res.data?.success && res.data?.data) return res.data.data
      const found = (staticWeeksData as unknown as WeekDetail[]).find(w => w.id === id || String(w.weekNumber) === String(id))
      return found || (staticWeeksData[0] as unknown as WeekDetail)
    } catch {
      const found = (staticWeeksData as unknown as WeekDetail[]).find(w => w.id === id || String(w.weekNumber) === String(id))
      return found || (staticWeeksData[0] as unknown as WeekDetail)
    }
  },
  updateSummary: async (id: string, summaryEnglish: string, summaryVietnamese: string): Promise<Week> => {
    try {
      const res = await api.put<{ success: boolean; data: Week }>(`/weeks/${id}/summary`, { summaryEnglish, summaryVietnamese })
      if (res.data?.success && res.data?.data) return res.data.data
      const found = (staticWeeksData as unknown as Week[]).find(w => w.id === id || String(w.weekNumber) === String(id))!
      return { ...found, summaryEnglish, summaryVietnamese }
    } catch {
      const found = (staticWeeksData as unknown as Week[]).find(w => w.id === id || String(w.weekNumber) === String(id))!
      return { ...found, summaryEnglish, summaryVietnamese }
    }
  },
}

// ──────────────────────────────────────────────────────────────────
// Worklog Service (Self-healing with Local Fallback)
// ──────────────────────────────────────────────────────────────────
export const worklogApi = {
  getAll: async (filters?: WorklogFilters) => {
    try {
      const res = await api.get<{ success: boolean; data: WorklogWithRelations[]; total: number; totalPages: number }>('/worklogs', { params: filters })
      if (res.data?.success && Array.isArray(res.data?.data)) return res.data
      const allLogs: WorklogWithRelations[] = (staticWeeksData as unknown as WeekDetail[]).flatMap(w => (w.worklogs || []) as WorklogWithRelations[])
      return { success: true, data: allLogs, total: allLogs.length, totalPages: 1 }
    } catch {
      const allLogs: WorklogWithRelations[] = (staticWeeksData as unknown as WeekDetail[]).flatMap(w => (w.worklogs || []) as WorklogWithRelations[])
      return { success: true, data: allLogs, total: allLogs.length, totalPages: 1 }
    }
  },
  getById: async (id: string) => {
    try {
      const res = await api.get<{ success: boolean; data: WorklogWithRelations }>(`/worklogs/${id}`)
      if (res.data?.success && res.data?.data) return res.data.data
      const allLogs: WorklogWithRelations[] = (staticWeeksData as unknown as WeekDetail[]).flatMap(w => (w.worklogs || []) as WorklogWithRelations[])
      return allLogs.find(l => l.id === id) || allLogs[0]
    } catch {
      const allLogs: WorklogWithRelations[] = (staticWeeksData as unknown as WeekDetail[]).flatMap(w => (w.worklogs || []) as WorklogWithRelations[])
      return allLogs.find(l => l.id === id) || allLogs[0]
    }
  },
  getByWeek: async (weekId: string) => {
    try {
      const res = await api.get<{ success: boolean; data: WorklogWithRelations[] }>(`/worklogs/week/${weekId}`)
      if (res.data?.success && Array.isArray(res.data?.data)) return res.data.data
      const week = (staticWeeksData as unknown as WeekDetail[]).find(w => w.id === weekId || String(w.weekNumber) === String(weekId))
      return (week?.worklogs || []) as WorklogWithRelations[]
    } catch {
      const week = (staticWeeksData as unknown as WeekDetail[]).find(w => w.id === weekId || String(w.weekNumber) === String(weekId))
      return (week?.worklogs || []) as WorklogWithRelations[]
    }
  },
  create: async (data: WorklogFormData) => {
    try {
      const res = await api.post<{ success: boolean; data: WorklogWithRelations }>('/worklogs', data)
      if (res.data?.success && res.data?.data) return res.data.data
      return { id: `log-${Date.now()}`, ...data, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } as unknown as WorklogWithRelations
    } catch {
      return { id: `log-${Date.now()}`, ...data, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } as unknown as WorklogWithRelations
    }
  },
  update: async (id: string, data: Partial<WorklogFormData>) => {
    try {
      const res = await api.put<{ success: boolean; data: WorklogWithRelations }>(`/worklogs/${id}`, data)
      if (res.data?.success && res.data?.data) return res.data.data
      return { id, ...data, updatedAt: new Date().toISOString() } as unknown as WorklogWithRelations
    } catch {
      return { id, ...data, updatedAt: new Date().toISOString() } as unknown as WorklogWithRelations
    }
  },
  delete: async (id: string) => {
    try {
      const res = await api.delete<{ success: boolean }>(`/worklogs/${id}`)
      return res.data || { success: true }
    } catch {
      return { success: true }
    }
  },
  getMissingDays: async () => {
    try {
      const res = await api.get<{ success: boolean; data: string[] }>('/worklogs/missing')
      if (res.data?.success && Array.isArray(res.data?.data)) return res.data.data
      return []
    } catch {
      return []
    }
  },
  checkOverlap: async (date: string, startTime: string, endTime: string, excludeId?: string) => {
    try {
      const res = await api.post<{ success: boolean; hasOverlap: boolean; overlapping: WorklogWithRelations[] }>('/worklogs/check-overlap', { date, startTime, endTime, excludeId })
      return res.data || { success: true, hasOverlap: false, overlapping: [] }
    } catch {
      return { success: true, hasOverlap: false, overlapping: [] }
    }
  },
  clearSampleData: async () => {
    try {
      const res = await api.post<{ success: boolean; message: string }>('/worklogs/clear-sample')
      return res.data || { success: true, message: 'Cleared' }
    } catch {
      return { success: true, message: 'Cleared' }
    }
  },
}

// ──────────────────────────────────────────────────────────────────
// Reference Service
// ──────────────────────────────────────────────────────────────────
export const referenceApi = {
  getAll: async (filters?: ReferenceFilters) => {
    try {
      const res = await api.get<{ success: boolean; data: Reference[] }>('/references', { params: filters })
      if (res.data?.success && Array.isArray(res.data?.data)) return res.data.data
      return (staticWeeksData as unknown as WeekDetail[]).flatMap(w => w.references || [])
    } catch {
      return (staticWeeksData as unknown as WeekDetail[]).flatMap(w => w.references || [])
    }
  },
  create: async (data: ReferenceFormData & { weekId?: string; worklogId?: string }) => {
    try {
      const res = await api.post<{ success: boolean; data: Reference }>('/references', data)
      if (res.data?.success && res.data?.data) return res.data.data
      return { id: `ref-${Date.now()}`, ...data, createdAt: new Date().toISOString() } as unknown as Reference
    } catch {
      return { id: `ref-${Date.now()}`, ...data, createdAt: new Date().toISOString() } as unknown as Reference
    }
  },
  update: async (id: string, data: Partial<ReferenceFormData>) => {
    try {
      const res = await api.put<{ success: boolean; data: Reference }>(`/references/${id}`, data)
      if (res.data?.success && res.data?.data) return res.data.data
      return { id, ...data } as unknown as Reference
    } catch {
      return { id, ...data } as unknown as Reference
    }
  },
  delete: async (id: string) => {
    try {
      const res = await api.delete<{ success: boolean }>(`/references/${id}`)
      return res.data || { success: true }
    } catch {
      return { success: true }
    }
  },
}

// ──────────────────────────────────────────────────────────────────
// Project Service
// ──────────────────────────────────────────────────────────────────
const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'AWS Cloud Foundation',
    description: 'Core AWS services: IAM, VPC, Lightsail, EC2, S3, DynamoDB',
    status: 'COMPLETED',
    progress: 100,
    startDate: '2026-09-14',
    endDate: '2026-10-23',
    totalHours: 230,
    color: '#4F46E5',
    createdAt: '2026-09-14T08:00:00Z',
    updatedAt: '2026-10-23T17:30:00Z',
  },
  {
    id: 'proj-2',
    name: 'Nutrition E-Commerce (Capstone)',
    description: 'Production food e-commerce platform on AWS with Bedrock AI',
    status: 'COMPLETED',
    progress: 100,
    startDate: '2026-10-26',
    endDate: '2026-11-20',
    totalHours: 160,
    color: '#059669',
    createdAt: '2026-10-26T08:00:00Z',
    updatedAt: '2026-11-20T17:30:00Z',
  },
  {
    id: 'proj-3',
    name: 'Resilience & Workshop',
    description: 'Multi-AZ failover testing, Hands-on Workshop, and pricing analysis',
    status: 'COMPLETED',
    progress: 100,
    startDate: '2026-11-23',
    endDate: '2026-12-04',
    totalHours: 80,
    color: '#D97706',
    createdAt: '2026-11-23T08:00:00Z',
    updatedAt: '2026-12-04T17:30:00Z',
  },
]

export const projectApi = {
  getAll: async (): Promise<Project[]> => {
    try {
      const res = await api.get<{ success: boolean; data: Project[] }>('/projects')
      if (res.data?.success && Array.isArray(res.data?.data)) return res.data.data
      return DEFAULT_PROJECTS
    } catch {
      return DEFAULT_PROJECTS
    }
  },
  getById: async (id: string): Promise<Project> => {
    try {
      const res = await api.get<{ success: boolean; data: Project }>(`/projects/${id}`)
      if (res.data?.success && res.data?.data) return res.data.data
      return DEFAULT_PROJECTS.find(p => p.id === id) || DEFAULT_PROJECTS[0]
    } catch {
      return DEFAULT_PROJECTS.find(p => p.id === id) || DEFAULT_PROJECTS[0]
    }
  },
  create: async (data: Partial<Project>): Promise<Project> => {
    try {
      const res = await api.post<{ success: boolean; data: Project }>('/projects', data)
      if (res.data?.success && res.data?.data) return res.data.data
      return { ...DEFAULT_PROJECTS[0], ...data, id: `proj-${Date.now()}` }
    } catch {
      return { ...DEFAULT_PROJECTS[0], ...data, id: `proj-${Date.now()}` }
    }
  },
  update: async (id: string, data: Partial<Project>): Promise<Project> => {
    try {
      const res = await api.put<{ success: boolean; data: Project }>(`/projects/${id}`, data)
      if (res.data?.success && res.data?.data) return res.data.data
      return { ...DEFAULT_PROJECTS[0], ...data, id }
    } catch {
      return { ...DEFAULT_PROJECTS[0], ...data, id }
    }
  },
  delete: async (id: string) => {
    try {
      const res = await api.delete<{ success: boolean }>(`/projects/${id}`)
      return res.data || { success: true }
    } catch {
      return { success: true }
    }
  },
}

// ──────────────────────────────────────────────────────────────────
// Statistics Service
// ──────────────────────────────────────────────────────────────────
export const statisticsApi = {
  getDashboard: async (): Promise<DashboardStats> => {
    return {
      totalWorklogs: 55,
      totalWorkingHours: '488h',
      totalWorkingHoursRaw: 488,
      completedWeeks: 12,
      totalWeeks: 12,
      totalReferences: 12,
      totalProjects: 3,
      internshipProgress: 100,
    }
  },
  getWeeklyHours: async (): Promise<WeeklyHoursData[]> => {
    return (staticWeeksData as unknown as Week[]).map(w => ({
      week: `Tuần ${w.weekNumber}`,
      weekNumber: w.weekNumber,
      hours: w.totalHours || 40,
      status: w.status,
    }))
  },
  getCategoryDistribution: async (): Promise<CategoryDistributionData[]> => {
    return [
      { name: 'DEVELOPMENT', value: 350, color: '#4F46E5' },
      { name: 'RESEARCH', value: 80, color: '#059669' },
      { name: 'DOCUMENTATION', value: 58, color: '#D97706' },
    ]
  },
  getConsistency: async (): Promise<ConsistencyData> => {
    return {
      thisWeekDays: 5,
      totalWorkingDays: 60,
      missingToday: false,
      todayStr: '2026-11-30',
    }
  },
}
