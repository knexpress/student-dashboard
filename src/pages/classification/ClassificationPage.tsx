import { motion } from 'framer-motion'
import { Cpu, Gauge, Layers, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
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
import { AcademicHealthDial } from '../../components/charts/ExecutiveCharts'
import { GlassCard } from '../../components/ui/GlassCard'
import { MotionSection } from '../../components/ui/MotionSection'

export function ClassificationPage() {
  const { t } = useTranslation()
  const [risk, setRisk] = useState(38)
  const [scanning, setScanning] = useState(true)

  useEffect(() => {
    const id = window.setInterval(() => {
      setRisk((v) => {
        const n = Math.min(72, Math.max(24, v + (Math.random() > 0.5 ? 3 : -2)))
        return n
      })
    }, 1400)
    const stop = window.setTimeout(() => setScanning(false), 2400)
    return () => {
      window.clearInterval(id)
      window.clearTimeout(stop)
    }
  }, [])

  const probs = [
    { label: 'T+30d · Excellent', val: 0.62 },
    { label: 'T+90d · Developing', val: 0.48 },
    { label: 'T+120d · At risk', val: 0.14 },
  ]

  const trajectory = probs.map((p, idx) => ({ x: `${idx}`, y: Math.round(p.val * 100) }))

  return (
    <div className="space-y-10 pb-16">
      <MotionSection title={t('classification.title')} kicker={t('classification.engine')}>
        <p className="text-sm text-muted">{t('classification.subtitle')}</p>
      </MotionSection>

      <GlassCard glow className="relative overflow-hidden">
        {scanning ? (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgb(79_140_255_/_12%)] to-transparent"
          >
            <motion.div
              className="absolute inset-x-[12%] top-[-40%] h-[180%] w-[140%] translate-x-[-10%] bg-[conic-gradient(at_40%_20%,rgba(0,210,255,.45),transparent_55%)]"
              animate={{ rotate: [0, 12, -16, 0], opacity: [0.25, 0.75, 0.3] }}
              transition={{ repeat: Infinity, duration: 4 }}
            />
            <motion.div
              className="absolute inset-x-16 top-0 h-48 bg-[linear-gradient(180deg,rgba(79,140,255,.45),transparent)]"
              animate={{ y: ['-50%', '120%'] }}
              transition={{ repeat: Infinity, duration: 2.6, ease: 'linear' }}
            />
          </motion.div>
        ) : null}

        <div className="relative z-10 grid gap-6 p-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Cpu className="h-6 w-6 text-electric" />
              <p className="text-xs uppercase tracking-[0.24em] text-muted">{t('classification.engine')}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { key: 'excellent', color: 'from-emerald/30 to-transparent', score: '82%' },
                { key: 'developing', color: 'from-electric/25 to-transparent', score: '63%' },
                { key: 'risk', color: 'from-red-alert/25 to-transparent', score: `${risk}%` },
              ].map((card) => (
                <motion.div
                  key={card.key}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl border border-[rgb(148_163_184_/_14%)] bg-gradient-to-br ${card.color} p-4`}
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">
                    {t(`classification.${card.key}`)}
                  </p>
                  <p className="mt-2 font-display text-3xl font-semibold text-soft-white">{card.score}</p>
                  <p className="text-[11px] text-muted">Composite · explainable</p>
                </motion.div>
              ))}
            </div>
            <div className="glass-panel rounded-2xl border border-[rgb(148_163_184_/_14%)] p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('classification.meter')}</p>
                <Gauge className="h-5 w-5 text-amber" />
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-[rgb(18_26_47_/_80%)]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-electric via-cyan-accent to-emerald"
                  animate={{ width: `${risk}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                />
              </div>
              <p className="mt-3 text-sm text-muted">Continuous recalculation · audit trail attached</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('classification.probability')}</p>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trajectory}>
                  <CartesianGrid stroke="rgba(148,163,184,.12)" vertical={false} />
                  <XAxis dataKey="x" hide />
                  <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(18,26,47,.95)',
                      border: '1px solid rgba(148,163,184,.15)',
                      borderRadius: 12,
                      color: '#F8FAFC',
                    }}
                  />
                  <Area type="monotone" dataKey="y" stroke="#4F8CFF" fill="rgba(79,140,255,.18)" animationDuration={1200} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-2xl border border-[rgb(148_163_184_/_12%)] bg-[rgb(11_16_32_/_70%)] p-4 text-sm text-muted">
              <div className="flex items-center gap-2 text-soft-white">
                <Sparkles className="h-4 w-4 text-cyan-accent" />
                {t('classification.recommendEngine')}
              </div>
              <p className="mt-2 leading-relaxed">
                Apply guided coaching path B for cluster C-12. Escalate if two consecutive signals dip below guardrail.
              </p>
            </div>
            <div className="rounded-2xl border border-[rgb(148_163_184_/_12%)] p-3">
              <AcademicHealthDial value={82} />
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-6 md:grid-cols-3">
        {probs.map((p, idx) => (
          <GlassCard key={p.label} delay={idx * 0.05}>
            <div className="space-y-3 p-5">
              <Layers className="h-5 w-5 text-electric" />
              <p className="font-semibold text-soft-white">{p.label}</p>
              <motion.p
                className="text-4xl font-semibold"
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                {(p.val * 100).toFixed(0)}%
              </motion.p>
              <p className="text-xs text-muted">Rolling ensemble · tempered by registrar priors</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
