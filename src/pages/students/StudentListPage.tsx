import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, Mail, MapPin, Plus, Search, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { AddStudentModal } from '../../components/students/AddStudentModal'
import { GlassCard } from '../../components/ui/GlassCard'
import { MotionSection } from '../../components/ui/MotionSection'
import { statusLabelKey, useStudents } from '../../context/StudentsContext'
import type { StudentStatus } from '../../types/student'

const statusStyle: Record<StudentStatus, string> = {
  excellent: 'border-emerald/45 bg-emerald/10 text-emerald',
  developing: 'border-electric/40 bg-electric/10 text-electric',
  at_risk: 'border-red-alert/45 bg-red-alert/10 text-red-alert',
}

export function StudentListPage() {
  const { t } = useTranslation()
  const { students } = useStudents()
  const [query, setQuery] = useState('')
  const [addOpen, setAddOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return students
    return students.filter(
      (s) =>
        s.fullName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.campus.toLowerCase().includes(q) ||
        s.degree.toLowerCase().includes(q) ||
        s.institution.toLowerCase().includes(q),
    )
  }, [query, students])

  return (
    <div className="space-y-8 pb-16">
      <MotionSection title={t('students.listTitle')} kicker={t('nav.students')}>
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm text-muted">{t('students.listSubtitle')}</p>
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setAddOpen(true)}
            className="inline-flex items-center gap-2 self-start rounded-2xl bg-gradient-to-r from-electric to-cyan-accent px-5 py-3 text-xs font-semibold text-navy-deep shadow-[0_18px_60px_rgba(79,140,255,.32)] sm:self-auto"
          >
            <Plus className="h-4 w-4" />
            {t('students.addStudent')}
          </motion.button>
        </div>
      </MotionSection>

      <GlassCard>
        <div className="flex flex-col gap-4 border-b border-[color:var(--border-muted)] p-5 md:flex-row md:items-center md:justify-between">
          <div className="relative flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-[color:var(--border-default)] bg-[var(--bg-row-soft)] px-3 py-2.5">
            <Search className="h-4 w-4 shrink-0 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('students.searchPlaceholder')}
              className="min-w-0 flex-1 bg-transparent text-sm text-soft-white outline-none placeholder:text-muted"
              aria-label={t('students.searchPlaceholder')}
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <Users className="h-4 w-4 text-cyan-accent" />
            {t('students.count', { count: filtered.length })}
          </div>
        </div>

        {filtered.length === 0 ?
          <div className="px-5 py-16 text-center">
            <p className="font-display text-lg font-semibold text-soft-white">{t('students.emptyTitle')}</p>
            <p className="mt-2 text-sm text-muted">{t('students.emptyHint')}</p>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              onClick={() => setAddOpen(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-electric/35 bg-electric/10 px-4 py-2 text-xs font-semibold text-electric"
            >
              <Plus className="h-4 w-4" />
              {t('students.addStudent')}
            </motion.button>
          </div>
        : <ul className="divide-y divide-[color:var(--border-faint)]">
            {filtered.map((s, idx) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.03, 0.35) }}
              >
                <Link
                  to={`/students/${s.id}`}
                  className="group flex flex-col gap-4 p-5 transition-colors hover:bg-[color:var(--list-row-hover)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[rgb(79_140_255_/_25%)] bg-gradient-to-br from-electric/20 to-cyan-accent/10 font-display text-lg font-bold text-soft-white shadow-inner">
                      {initials(s.fullName)}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate font-display text-lg font-semibold text-soft-white group-hover:text-cyan-accent">
                          {s.fullName}
                        </p>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle[s.status]}`}
                        >
                          {t(statusLabelKey(s.status))}
                        </span>
                      </div>
                      <p className="flex items-center gap-2 truncate text-sm text-muted">
                        <GraduationCap className="h-4 w-4 shrink-0 text-electric" />
                        {s.degree}
                      </p>
                      <p className="flex items-center gap-2 truncate text-xs text-muted">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        {s.campus}
                      </p>
                      <p className="flex items-center gap-2 truncate text-xs text-muted">
                        <Mail className="h-3.5 w-3.5 shrink-0" />
                        {s.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-6 sm:flex-col sm:items-end sm:gap-2">
                    <div className="text-end">
                      <p className="text-xs uppercase tracking-[0.14em] text-muted">{t('student.gpa')}</p>
                      <p className="font-display text-xl font-semibold text-soft-white">{s.gpa.toFixed(2)}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-xl border border-[color:var(--border-strong)] px-3 py-1.5 text-xs font-semibold text-electric transition group-hover:border-electric/40">
                      {t('students.openProfile')}
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 rtl:rotate-180 group-hover:rtl:-translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        }
      </GlassCard>

      <AddStudentModal open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  )
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase()
  return `${parts[0]![0]!}${parts[parts.length - 1]![0]!}`.toUpperCase()
}
