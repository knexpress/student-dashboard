import { motion } from 'framer-motion'
import { Filter, LineChart as LineIcon, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { GlassCard } from '../../components/ui/GlassCard'
import { MotionSection } from '../../components/ui/MotionSection'

const semesters = ['2024-S1', '2024-S2', '2025-S1', '2025-S2'] as const

export function AcademicTrackingPage() {
  const { t } = useTranslation()
  const [sem, setSem] = useState<(typeof semesters)[number]>('2025-S1')

  const data = useMemo(
    () => [
      { course: 'ML Systems', grade: 3.7, hours: 3 },
      { course: 'Ethics of AI', grade: 3.9, hours: 2 },
      { course: 'Probabilistic Models', grade: 3.4, hours: 4 },
      { course: 'Renewable Grid', grade: 3.8, hours: 3 },
    ],
    [],
  )

  const series = useMemo(
    () => [
      { label: 'S1', gpa: 3.22 },
      { label: 'S2', gpa: 3.35 },
      { label: 'S3', gpa: 3.48 },
      { label: 'S4', gpa: 3.56 },
    ],
    [],
  )

  return (
    <div className="space-y-10 pb-16">
      <MotionSection title={t('academic.title')} kicker={t('app.tagline')}>
        <p className="text-sm text-muted">{t('academic.subtitle')}</p>
      </MotionSection>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-2xl border border-[rgb(148_163_184_/_16%)] bg-[rgb(18_26_47_/_70%)] px-3 py-2 text-xs text-muted">
          <Filter className="h-4 w-4 text-electric" />
          {t('academic.filterSem')}
        </div>
        <div className="flex flex-wrap gap-2">
          {semesters.map((key) => (
            <motion.button
              key={key}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setSem(key)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                sem === key ?
                  'border-electric/50 bg-electric/15 text-soft-white shadow-[0_12px_40px_rgba(79,140,255,.25)]'
                : 'border-[rgb(148_163_184_/_16%)] text-muted hover:border-electric/30'
              }`}
            >
              {key}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('academic.gpaSem')}</p>
                <p className="font-display text-lg font-semibold">Progression · {sem}</p>
              </div>
              <LineIcon className="h-5 w-5 text-cyan-accent" />
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={series}>
                  <defs>
                    <linearGradient id="gpaTrack" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#18C37E" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#121A2F" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(148,163,184,.12)" vertical={false} />
                  <XAxis dataKey="label" stroke="#94A3B8" tickLine={false} axisLine={false} />
                  <YAxis domain={[3, 3.75]} stroke="#94A3B8" tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(18,26,47,.95)',
                      border: '1px solid rgba(148,163,184,.15)',
                      borderRadius: 12,
                      color: '#F8FAFC',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="gpa"
                    stroke="#18C37E"
                    strokeWidth={3}
                    fill="url(#gpaTrack)"
                    isAnimationActive
                    animationDuration={1400}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </GlassCard>

        <GlassCard glow>
          <div className="space-y-4 p-6">
            <Sparkles className="h-5 w-5 text-amber" />
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('academic.insightAi')}</p>
            <p className="text-sm leading-relaxed text-soft-white">
              Semester {sem}: Model highlights durable improvement in probabilistic coursework. Recommend pairing with
              office hours uplift for calculus-adjacent topics.
            </p>
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-3">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[rgb(148_163_184_/_10%)] p-6">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('academic.courses')}</p>
              <p className="font-display text-lg font-semibold">Course breakdown</p>
            </div>
            <div className="flex gap-6 text-sm">
              <div>
                <p className="text-muted">{t('academic.completed')}</p>
                <p className="text-2xl font-semibold">132h</p>
              </div>
              <div>
                <p className="text-muted">{t('academic.remaining')}</p>
                <p className="text-2xl font-semibold">18h</p>
              </div>
            </div>
          </div>
          <div className="grid gap-3 p-6 md:grid-cols-2">
            {data.map((row, idx) => (
              <motion.div
                key={row.course}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="rounded-2xl border border-[rgb(148_163_184_/_12%)] bg-[rgb(11_16_32_/_70%)] px-4 py-3 hover:border-electric/35 hover:shadow-[0_14px_50px_rgb(79_140_255_/_12%)]"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-soft-white">{row.course}</p>
                  <span className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-semibold text-emerald">
                    GPA {row.grade.toFixed(1)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted">{row.hours} credit hours · {sem}</p>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
