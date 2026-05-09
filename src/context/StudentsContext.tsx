/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Student, StudentStatus } from '../types/student'

const STORAGE_KEY = 'smes-students-v1'

const SEED: Student[] = [
  {
    id: 'seed-nora',
    fullName: 'Nora Al-Mansouri',
    email: 'n.almansouri@univ.edu',
    campus: 'Riyadh · North campus',
    degree: 'Data Science · Renewable systems lab',
    gpa: 3.68,
    completedHours: 132,
    remainingHours: 18,
    status: 'excellent',
    sponsor: 'National Excellence Scholarship',
    institution: 'North Campus University',
    studyPeriod: '2023 — 2026',
  },
  {
    id: 'seed-omar',
    fullName: 'Omar Haddad',
    email: 'o.haddad@univ.edu',
    campus: 'Jeddah · Coastal campus',
    degree: 'Biomedical Engineering',
    gpa: 3.21,
    completedHours: 98,
    remainingHours: 52,
    status: 'developing',
    sponsor: 'STEM Access Fund',
    institution: 'Coastal Institute of Technology',
    studyPeriod: '2022 — 2026',
  },
]

function loadInitial(): Student[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED))
      return SEED
    }
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED))
      return SEED
    }
    return parsed as Student[]
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED))
    return SEED
  }
}

function persist(list: Student[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

type StudentsContextValue = {
  students: Student[]
  getById: (id: string) => Student | undefined
  addStudent: (input: Omit<Student, 'id'> & { id?: string }) => Student
}

const StudentsContext = createContext<StudentsContextValue | null>(null)

export function StudentsProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(() => loadInitial())

  const getById = useCallback(
    (id: string) => students.find((s) => s.id === id),
    [students],
  )

  const addStudent = useCallback((input: Omit<Student, 'id'> & { id?: string }) => {
    const row: Student = {
      ...input,
      id: input.id ?? `stu_${crypto.randomUUID()}`,
    }
    setStudents((prev) => {
      const next = [row, ...prev]
      persist(next)
      return next
    })
    return row
  }, [])

  const value = useMemo(
    () => ({ students, getById, addStudent }),
    [addStudent, getById, students],
  )

  return <StudentsContext.Provider value={value}>{children}</StudentsContext.Provider>
}

export function useStudents() {
  const ctx = useContext(StudentsContext)
  if (!ctx) throw new Error('StudentsProvider missing')
  return ctx
}

export function statusLabelKey(status: StudentStatus): string {
  if (status === 'excellent') return 'classification.excellent'
  if (status === 'developing') return 'classification.developing'
  return 'classification.risk'
}
