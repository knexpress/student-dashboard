import { AnimatePresence, motion } from 'framer-motion'
import { UserPlus, X } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useNotifications } from '../../context/NotificationsContext'
import { useStudents } from '../../context/StudentsContext'
import type { StudentStatus } from '../../types/student'

type Props = {
  open: boolean
  onClose: () => void
}

export function AddStudentModal({ open, onClose }: Props) {
  const { t } = useTranslation()
  const { addStudent } = useStudents()
  const { pushToast } = useNotifications()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [campus, setCampus] = useState('')
  const [degree, setDegree] = useState('')
  const [gpa, setGpa] = useState('3.2')
  const [completedHours, setCompletedHours] = useState('90')
  const [remainingHours, setRemainingHours] = useState('30')
  const [status, setStatus] = useState<StudentStatus>('developing')
  const [sponsor, setSponsor] = useState('')
  const [institution, setInstitution] = useState('')
  const [studyPeriod, setStudyPeriod] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function reset() {
    setFullName('')
    setEmail('')
    setCampus('')
    setDegree('')
    setGpa('3.2')
    setCompletedHours('90')
    setRemainingHours('30')
    setStatus('developing')
    setSponsor('')
    setInstitution('')
    setStudyPeriod('')
  }

  function handleClose() {
    reset()
    onClose()
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 480))
    const row = addStudent({
      fullName: fullName.trim(),
      email: email.trim(),
      campus: campus.trim(),
      degree: degree.trim(),
      gpa: Math.min(4, Math.max(0, Number.parseFloat(gpa) || 0)),
      completedHours: Math.max(0, Number.parseInt(completedHours, 10) || 0),
      remainingHours: Math.max(0, Number.parseInt(remainingHours, 10) || 0),
      status,
      sponsor: sponsor.trim(),
      institution: institution.trim(),
      studyPeriod: studyPeriod.trim(),
    })
    pushToast({
      severity: 'success',
      title: t('students.addedTitle'),
      body: t('students.addedBody', { name: row.fullName }),
      timeLabel: 'now',
    })
    handleClose()
    navigate(`/students/${row.id}`)
    setSubmitting(false)
  }

  return (
    <AnimatePresence>
      {open ?
        <>
          <motion.button
            type="button"
            aria-label={t('common.close')}
            className="fixed inset-0 z-[60] bg-[color:var(--overlay-scrim)] backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          <motion.div
            role="dialog"
            aria-modal
            aria-labelledby="add-student-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed start-1/2 top-[6vh] z-[65] w-[min(560px,calc(100%-24px))] -translate-x-1/2 rounded-[28px] border border-[color:var(--border-strong)] bg-[var(--bg-modal)] p-[1px] shadow-float backdrop-blur-2xl sm:top-[8vh]"
          >
            <div className="max-h-[86vh] overflow-y-auto rounded-[26px] bg-gradient-to-br from-[rgb(79_140_255_/_08%)] via-[color:var(--modal-gradient-via)] to-[rgb(0_210_255_/_06%)]">
              <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-[color:var(--border-muted)] bg-[var(--bg-header-sticky)] px-5 py-4 backdrop-blur-xl sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-cyan-accent shadow-[0_14px_40px_rgba(79,140,255,.35)]">
                    <UserPlus className="h-5 w-5 text-navy-deep" />
                  </div>
                  <div>
                    <h2 id="add-student-title" className="font-display text-lg font-semibold text-soft-white">
                      {t('students.addStudent')}
                    </h2>
                    <p className="text-xs text-muted">{t('students.addSubtitle')}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[color:var(--border-strong)] text-muted hover:bg-[var(--bg-track)] hover:text-soft-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5 sm:px-6 sm:py-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-1.5 text-sm">
                    <span className="text-xs uppercase tracking-[0.14em] text-muted">{t('students.fieldName')}</span>
                    <input
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-[color:var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-soft-white outline-none focus:border-electric/45"
                    />
                  </label>
                  <label className="space-y-1.5 text-sm">
                    <span className="text-xs uppercase tracking-[0.14em] text-muted">{t('student.contact')}</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-[color:var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-soft-white outline-none focus:border-electric/45"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-1.5 text-sm">
                    <span className="text-xs uppercase tracking-[0.14em] text-muted">{t('students.fieldCampus')}</span>
                    <input
                      value={campus}
                      onChange={(e) => setCampus(e.target.value)}
                      className="w-full rounded-xl border border-[color:var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-soft-white outline-none focus:border-electric/45"
                      placeholder=""
                    />
                  </label>
                  <label className="space-y-1.5 text-sm">
                    <span className="text-xs uppercase tracking-[0.14em] text-muted">{t('student.degree')}</span>
                    <input
                      value={degree}
                      onChange={(e) => setDegree(e.target.value)}
                      className="w-full rounded-xl border border-[color:var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-soft-white outline-none focus:border-electric/45"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <label className="space-y-1.5 text-sm">
                    <span className="text-xs uppercase tracking-[0.14em] text-muted">{t('student.gpa')}</span>
                    <input
                      type="number"
                      step="0.01"
                      min={0}
                      max={4}
                      value={gpa}
                      onChange={(e) => setGpa(e.target.value)}
                      className="w-full rounded-xl border border-[color:var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-soft-white outline-none focus:border-electric/45"
                    />
                  </label>
                  <label className="space-y-1.5 text-sm">
                    <span className="text-xs uppercase tracking-[0.14em] text-muted">{t('academic.completed')}</span>
                    <input
                      type="number"
                      min={0}
                      value={completedHours}
                      onChange={(e) => setCompletedHours(e.target.value)}
                      className="w-full rounded-xl border border-[color:var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-soft-white outline-none focus:border-electric/45"
                    />
                  </label>
                  <label className="space-y-1.5 text-sm">
                    <span className="text-xs uppercase tracking-[0.14em] text-muted">{t('academic.remaining')}</span>
                    <input
                      type="number"
                      min={0}
                      value={remainingHours}
                      onChange={(e) => setRemainingHours(e.target.value)}
                      className="w-full rounded-xl border border-[color:var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-soft-white outline-none focus:border-electric/45"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5 text-sm">
                  <span className="text-xs uppercase tracking-[0.14em] text-muted">{t('students.fieldStatus')}</span>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as StudentStatus)}
                    className="w-full rounded-xl border border-[color:var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-soft-white outline-none focus:border-electric/45"
                  >
                    <option value="excellent">{t('classification.excellent')}</option>
                    <option value="developing">{t('classification.developing')}</option>
                    <option value="at_risk">{t('classification.risk')}</option>
                  </select>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-1.5 text-sm">
                    <span className="text-xs uppercase tracking-[0.14em] text-muted">{t('student.sponsor')}</span>
                    <input
                      value={sponsor}
                      onChange={(e) => setSponsor(e.target.value)}
                      className="w-full rounded-xl border border-[color:var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-soft-white outline-none focus:border-electric/45"
                    />
                  </label>
                  <label className="space-y-1.5 text-sm">
                    <span className="text-xs uppercase tracking-[0.14em] text-muted">{t('student.school')}</span>
                    <input
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      className="w-full rounded-xl border border-[color:var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-soft-white outline-none focus:border-electric/45"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5 text-sm">
                  <span className="text-xs uppercase tracking-[0.14em] text-muted">{t('student.period')}</span>
                  <input
                    value={studyPeriod}
                    onChange={(e) => setStudyPeriod(e.target.value)}
                    placeholder="2024 — 2028"
                    className="w-full rounded-xl border border-[color:var(--border-strong)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-soft-white outline-none focus:border-electric/45"
                  />
                </label>

                <div className="flex flex-wrap justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-xl border border-[color:var(--border-accent)] px-4 py-2.5 text-xs font-semibold text-muted hover:border-electric/35 hover:text-soft-white"
                  >
                    {t('common.cancel')}
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={submitting}
                    className="rounded-xl bg-gradient-to-r from-electric to-cyan-accent px-5 py-2.5 text-xs font-semibold text-navy-deep shadow-[0_16px_50px_rgba(79,140,255,.28)] disabled:opacity-60"
                  >
                    {submitting ? '…' : t('students.saveStudent')}
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      : null}
    </AnimatePresence>
  )
}
