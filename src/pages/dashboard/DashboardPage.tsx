import { motion } from 'framer-motion'
import { Brain, CalendarClock, Layers3, Radar, Sparkles, Users } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  AcademicHealthDial,
  GpaSparkline,
  InstitutionBars,
  RiskHeatmap,
} from '../../components/charts/ExecutiveCharts'
import { useNotifications } from '../../context/NotificationsContext'
import { GlassCard } from '../../components/ui/GlassCard'
import { AnimatedCounter } from '../../components/ui/AnimatedCounter'
import { MotionSection } from '../../components/ui/MotionSection'
import { Skeleton } from '../../components/ui/Skeleton'

const kpis = [
  { key: 'totalStudents', value: 1248, accent: 'from-[rgb(79_140_255_/_25%)] to-transparent', Icon: Users },
  { key: 'excellent', value: 412, accent: 'from-[rgb(24_195_126_/_22%)] to-transparent', Icon: Sparkles },
  { key: 'developing', value: 556, accent: 'from-[rgb(0_210_255_/_18%)] to-transparent', Icon: Layers3 },
  { key: 'atRisk', value: 280, accent: 'from-[rgb(255_90_107_/_18%)] to-transparent', Icon: Radar },
] as const

export function DashboardPage() {
  const { t } = useTranslation()
  const { pushToast } = useNotifications()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 820)
    return () => window.clearTimeout(timer)
  }, [])

  const introToastRef = useRef(false)
  useEffect(() => {
    if (introToastRef.current) return
    introToastRef.current = true
    pushToast({
      severity: 'success',
      title: t('dashboard.recommend'),
      body: 'Model suggests proactive outreach on developing STEM cluster.',
      timeLabel: 'just now',
    })
  }, [pushToast, t])

  return (
    <div className="space-y-10 pb-14">
      <MotionSection title={t('dashboard.title')} kicker={t('app.tagline')}>
        <p className="max-w-3xl text-sm text-muted md:text-[15px]">{t('dashboard.subtitle')}</p>
      </MotionSection>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((metric, idx) => {
          const Icon = metric.Icon
          return (
            <GlassCard key={metric.key} delay={idx * 0.05} glow>
              <div className={`space-y-4 bg-gradient-to-br ${metric.accent} p-5`}>
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">
                    {t(`dashboard.${metric.key}`)}
                  </p>
                  <Icon className="h-5 w-5 text-cyan-accent" />
                </div>
                <div className="font-display text-4xl font-semibold text-soft-white">
                  {loading ? (
                    <Skeleton className="h-10 w-28" rounded="rounded-lg" />
                  ) : (
                    <AnimatedCounter value={metric.value} />
                  )}
                </div>
              </div>
            </GlassCard>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.72fr)]">
        <GlassCard>
          <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('dashboard.gpaTrend')}</p>
                <p className="font-display text-lg font-semibold">Trajectory · forecast aware</p>
              </div>
              <Brain className="h-6 w-6 text-electric" />
            </div>
            {loading ? <Skeleton className="h-64 w-full" /> : <GpaSparkline />}
          </div>
        </GlassCard>

        <GlassCard glow>
          <div className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('dashboard.forecast')}</p>
                <p className="font-display text-lg font-semibold">AI sentinel</p>
              </div>
              <motion.div
                className="rounded-full border border-[color:var(--border-strong)] px-3 py-1 text-xs text-cyan-accent"
                animate={{ boxShadow: ['0 0 0 rgba(0,210,255,0)', '0 0 24px rgba(0,210,255,.44)', '0 0 0 rgba(0,210,255,0)'] }}
                transition={{ repeat: Infinity, duration: 3.8 }}
              >
                +4.8% uplift
              </motion.div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <GlassCard delay={0.05}>
                <div className="p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('dashboard.insightLead')}</p>
                  <p className="mt-2 text-3xl font-semibold text-soft-white">92%</p>
                  <p className="text-xs text-muted">Confidence on term completion</p>
                </div>
              </GlassCard>
              <div className="glass-panel rounded-2xl border border-[color:var(--border-default)] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('dashboard.recommend')}</p>
                <ul className="mt-3 space-y-3 text-sm text-muted">
                  <li className="flex gap-2">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald shadow-[0_0_22px_rgb(24_195_126_/_60%)]" />
                    Activate micro-grants layer for humanities cluster.
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-amber shadow-[0_0_22px_rgb(255_181_71_/_60%)]" />
                    Increase cadence · at-risk biomedical paths.
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-electric shadow-[0_0_22px_rgb(79_140_255_/_60%)]" />
                    Institutional sync with North campus · recommended.
                  </li>
                </ul>
              </div>
              <GlassCard delay={0.08} className="md:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted">
                      {t('dashboard.followUps')} / {t('dashboard.interventionsActive')}
                    </p>
                    <p className="mt-2 text-2xl font-semibold">
                      <CalendarClock className="me-2 inline h-7 w-7 text-electric align-middle" />
                      43 / <span className="text-muted">129</span>
                    </p>
                  </div>
                  <div className="flex gap-6 text-sm">
                    <div className="text-center">
                      <p className="text-muted">Rolling 7d</p>
                      <p className="text-lg font-semibold text-emerald">+21%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-muted">Median latency</p>
                      <p className="text-lg font-semibold">1.9d</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <div className="space-y-2 p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('dashboard.institutions')}</p>
              <Layers3 className="h-5 w-5 text-muted" />
            </div>
            {loading ? <Skeleton className="h-64" /> : <InstitutionBars />}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('dashboard.heatmap')}</p>
              <Radar className="h-5 w-5 text-amber" />
            </div>
            {loading ? <Skeleton className="h-64" /> : <RiskHeatmap />}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2">
          <div className="grid gap-6 p-6 md:grid-cols-[0.92fr_1fr] md:items-center">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('dashboard.scholarships')}</p>
              <div className="grid grid-cols-3 gap-3 text-center font-display">
                {[
                  { label: 'Active', value: 18 },
                  { label: 'Allocated', value: 'M$92' },
                  { label: 'Utilization', value: '94%' },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -4 }}
                    className="glass-panel rounded-2xl border border-[color:var(--border-default)] px-3 py-4"
                  >
                    <p className="text-xl font-semibold text-soft-white">{item.value}</p>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-muted">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-muted">Academic health dial</p>
              {loading ? <Skeleton className="h-64" /> : <AcademicHealthDial value={74} />}
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
