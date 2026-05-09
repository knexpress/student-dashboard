import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, BookOpenCheck, ChevronDown, GraduationCap, Mail, MapPin, Shield, Timer } from 'lucide-react'
import { useState } from 'react'
import type { TFunction } from 'i18next'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useParams } from 'react-router-dom'
import { GlassCard } from '../../components/ui/GlassCard'
import { MotionSection } from '../../components/ui/MotionSection'
import { statusLabelKey, useStudents } from '../../context/StudentsContext'
import type { Student, StudentStatus } from '../../types/student'

const sections = ['personal', 'sponsor', 'school', 'degree', 'period', 'contact', 'history'] as const

const statusBadge: Record<StudentStatus, string> = {
  excellent: 'border-emerald/40 bg-emerald/10 text-emerald',
  developing: 'border-electric/40 bg-electric/10 text-electric',
  at_risk: 'border-red-alert/45 bg-red-alert/10 text-red-alert',
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase()
  return `${parts[0]![0]!}${parts[parts.length - 1]![0]!}`.toUpperCase()
}

export function StudentProfilePage() {
  const { t } = useTranslation()
  const { id } = useParams<{ id: string }>()
  const { getById } = useStudents()
  const student = id ? getById(id) : undefined

  const [open, setOpen] = useState<Record<(typeof sections)[number], boolean>>({
    personal: true,
    sponsor: false,
    school: true,
    degree: false,
    period: false,
    contact: true,
    history: true,
  })

  if (!id || !student) {
    return <Navigate to="/students" replace />
  }

  return (
    <div className="space-y-10 pb-16">
      <div className="flex flex-wrap items-center gap-3">
        <Link
          to="/students"
          className="inline-flex items-center gap-2 rounded-xl border border-[color:var(--border-strong)] px-3 py-2 text-xs font-semibold text-muted transition hover:border-electric/35 hover:text-soft-white"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          {t('students.backToList')}
        </Link>
      </div>

      <MotionSection title={t('student.title')} kicker={t('student.tags')}>
        <p className="text-sm text-muted">
          {student.fullName} · {student.degree}
        </p>
      </MotionSection>

      <GlassCard glow className="overflow-hidden">
        <div className="relative flex flex-col gap-8 p-8 md:flex-row md:items-center">
          <motion.div layout className="relative h-28 w-28 overflow-hidden rounded-[28px] border border-[rgb(79_140_255_/_35%)] shadow-[0_20px_70px_rgba(79,140,255,.38)]">
            <div className="absolute inset-0 bg-gradient-to-br from-electric via-cyan-accent to-emerald opacity-80" />
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-[28px] bg-[conic-gradient(at_30%_40%,rgba(255,255,255,.16),transparent)]"
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
            />
            <div className="relative z-10 grid h-full place-content-center font-display text-3xl font-semibold text-navy-deep">
              {initials(student.fullName)}
            </div>
          </motion.div>

          <div className="flex-1 space-y-5">
            <div className="flex flex-wrap gap-2">
              <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusBadge[student.status]}`}>
                {t(statusLabelKey(student.status))}
              </span>
              <span className="rounded-full border border-electric/40 bg-electric/10 px-3 py-1 text-xs font-semibold text-electric">
                {t('dashboard.scholarships')}
              </span>
              <span className="rounded-full border border-amber/35 bg-amber/10 px-3 py-1 text-xs font-semibold text-amber">
                {t('student.status')}: {t(`students.statusShort.${student.status}`)}
              </span>
            </div>
            <div className="space-y-2">
              <p className="font-display text-3xl font-semibold">{student.fullName}</p>
              <p className="text-muted">{student.degree}</p>
              <div className="flex flex-wrap gap-6 text-sm text-muted">
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-cyan-accent" />
                  {student.campus}
                </span>
                <span className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-cyan-accent" />
                  {student.email}
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: t('student.gpa'), value: student.gpa.toFixed(2), hint: t('students.hintGpaScale') },
                {
                  label: t('academic.completed'),
                  value: `${student.completedHours}h`,
                  hint: t('students.hintHours'),
                },
                {
                  label: t('academic.remaining'),
                  value: `${student.remainingHours}h`,
                  hint: student.studyPeriod || '—',
                },
              ].map((card) => (
                <motion.div
                  key={card.label}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-[color:var(--border-default)] bg-[var(--bg-card)] px-4 py-3"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-muted">{card.label}</p>
                  <motion.p
                    className="font-display text-2xl font-semibold"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    {card.value}
                  </motion.p>
                  <p className="text-[11px] text-muted">{card.hint}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">{t('student.summary')}</h3>
          {sections.map((key) => (
            <motion.button
              key={key}
              type="button"
              onClick={() => setOpen((s) => ({ ...s, [key]: !s[key] }))}
              className="w-full text-start"
            >
              <GlassCard>
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--border-strong)] bg-[var(--bg-elevated)]">
                      {key === 'personal' ? (
                        <Shield className="h-5 w-5 text-electric" />
                      ) : key === 'history' ? (
                        <BookOpenCheck className="h-5 w-5 text-emerald" />
                      ) : (
                        <GraduationCap className="h-5 w-5 text-cyan-accent" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-soft-white">{t(`student.${key}`)}</p>
                      <p className="text-xs text-muted">
                        {key === 'sponsor' ? student.sponsor : key === 'school' ? student.institution : key === 'period' ? student.studyPeriod : t('students.sectionHint')}
                      </p>
                    </div>
                  </div>
                  <motion.span animate={{ rotate: open[key] ? 180 : 0 }}>
                    <ChevronDown className="h-5 w-5 text-muted" />
                  </motion.span>
                </div>
                <AnimatePresence initial={false}>
                  {open[key] ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-[color:var(--border-muted)]"
                    >
                      <div className="grid gap-3 p-5 text-sm text-muted md:grid-cols-2">
                        {renderSectionFields(key, student, t)}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </GlassCard>
            </motion.button>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">{t('student.timeline')}</h3>
          <GlassCard>
            <div className="space-y-5 p-5">
              {[
                t('students.milestone1'),
                t('students.milestone2'),
                t('students.milestone3'),
              ].map((evt, idx) => (
                <motion.div
                  key={evt}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex gap-3"
                >
                  <Timer className="mt-1 h-4 w-4 text-electric" />
                  <div>
                    <p className="font-semibold text-soft-white">{evt}</p>
                    <p className="text-xs text-muted">
                      {t('students.milestoneMeta', { n: 4 + idx })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}

function renderSectionFields(key: (typeof sections)[number], s: Student, t: TFunction) {
  const rows: Record<(typeof sections)[number], string[]> = {
    personal: [s.fullName, s.email, s.campus],
    sponsor: [s.sponsor || '—', t('students.sponsorNote')],
    school: [s.institution, s.campus],
    degree: [s.degree, t('students.gpaLine', { value: s.gpa.toFixed(2) })],
    period: [s.studyPeriod || '—', `${s.completedHours}h · ${s.remainingHours}h`],
    contact: [s.email, s.campus],
    history: [t('students.historyBlurb')],
  }
  return rows[key].map((text, i) => (
    <motion.div key={`${key}-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {text}
    </motion.div>
  ))
}

