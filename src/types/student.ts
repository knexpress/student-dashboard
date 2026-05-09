export type StudentStatus = 'excellent' | 'developing' | 'at_risk'

export type Student = {
  id: string
  fullName: string
  email: string
  campus: string
  degree: string
  gpa: number
  completedHours: number
  remainingHours: number
  status: StudentStatus
  sponsor: string
  institution: string
  studyPeriod: string
}
