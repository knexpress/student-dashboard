import { motion } from 'framer-motion'
import { Landmark, Layers3, Map as MapIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts'
import {
  AcademicHealthDial,
  GpaSparkline,
  InstitutionBars,
  RiskHeatmap,
} from '../../components/charts/ExecutiveCharts'
import { GlassCard } from '../../components/ui/GlassCard'
import { MotionSection } from '../../components/ui/MotionSection'

const scatter = Array.from({ length: 42 }).map((_, i) => ({
  x: Math.sin(i) * 12 + (i % 7) + 35,
  y: Math.cos(i) * 8 + ((i + 5) % 9) + 30,
  z: Math.max(40, ((i * 7) % 400) + 60),
}))

export function AnalyticsPage() {
  const { t } = useTranslation()

  const riskBars = [
    { tier: 'Green', pct: 38 },
    { tier: 'Amber', pct: 32 },
    { tier: 'Crimson', pct: 12 },
    { tier: 'Stabilizing', pct: 18 },
  ]

  return (
    <div className="space-y-10 pb-16">
      <MotionSection title={t('analytics.title')} kicker={t('analytics.predict')}>
        <p className="text-sm text-muted">{t('analytics.subtitle')}</p>
      </MotionSection>

      <div className="grid gap-6 xl:grid-cols-4">
        <GlassCard glow className="xl:col-span-2">
          <div className="p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('analytics.yearGpa')}</p>
            <GpaSparkline />
          </div>
        </GlassCard>
        <GlassCard className="xl:col-span-2">
          <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('analytics.riskDist')}</p>
              <Layers3 className="h-5 w-5 text-amber" />
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riskBars}>
                  <CartesianGrid stroke="rgba(148,163,184,.12)" vertical={false} />
                  <XAxis dataKey="tier" stroke="#94A3B8" tickLine={false} axisLine={false} />
                  <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(79,140,255,.08)' }}
                    contentStyle={{
                      backgroundColor: 'rgba(18,26,47,.94)',
                      border: '1px solid rgba(148,163,184,.15)',
                      borderRadius: 12,
                      color: '#F8FAFC',
                    }}
                  />
                  <Bar dataKey="pct" fill="#FFB547" radius={[10, 10, 6, 6]} animationDuration={1200} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('analytics.scholar')}</p>
            <InstitutionBars />
          </div>
        </GlassCard>

        <GlassCard glow>
          <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('analytics.geo')}</p>
              <MapIcon className="h-5 w-5 text-emerald" />
            </div>
            <RiskHeatmap />
          </div>
        </GlassCard>

        <GlassCard className="xl:col-span-2">
          <div className="p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('analytics.compare')}</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                  <CartesianGrid stroke="rgba(148,163,184,.12)" />
                  <XAxis type="number" dataKey="x" name="North" stroke="#94A3B8" />
                  <YAxis type="number" dataKey="y" name="East" stroke="#94A3B8" />
                  <ZAxis type="number" dataKey="z" range={[120, 400]} />
                  <Tooltip
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{
                      backgroundColor: 'rgba(18,26,47,.94)',
                      border: '1px solid rgba(148,163,184,.15)',
                      borderRadius: 12,
                      color: '#F8FAFC',
                    }}
                  />
                  <Scatter name="Campuses" data={scatter} fill="#4F8CFF" isAnimationActive animationDuration={1600} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="xl:col-span-2">
          <div className="grid gap-6 p-6 md:grid-cols-[1fr_1fr] md:items-center">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted">
                <Landmark className="h-5 w-5 text-electric" />
                {t('analytics.predict')}
              </div>
              <p className="text-sm leading-relaxed text-muted">
                Ensemble projects 11% uplift in stewardship outcomes if supervisors adopt micro-feedback loops aligned with
                model confidence windows.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Confidence 0.94', 'Window 120d', 'Guardrails on'].map((chip, i) => (
                  <motion.span
                    key={chip}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-full border border-[rgb(148_163_184_/_16%)] bg-[rgb(18_26_47_/_60%)] px-3 py-1 text-xs text-muted"
                  >
                    {chip}
                  </motion.span>
                ))}
              </div>
            </div>
            <AcademicHealthDial value={91} />
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
