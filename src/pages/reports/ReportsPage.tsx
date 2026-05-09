import { motion, Reorder } from 'framer-motion'
import { FileText, GripVertical, Printer, Share } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GlassCard } from '../../components/ui/GlassCard'
import { MotionSection } from '../../components/ui/MotionSection'

const templateLibrary = ['Executive dossier', 'Risk snapshot', 'Sponsor KPI pack', 'Regulator appendix']

export function ReportsPage() {
  const { t } = useTranslation()
  const [progress, setProgress] = useState(34)
  const [sections, setSections] = useState([
    'Header · governance stamp',
    'Student trajectory · KPI grid',
    'Interventions · narrative',
    'Appendix · attestations',
  ])

  const runExport = () => {
    let p = 0
    setProgress(p)
    const id = window.setInterval(() => {
      p = Math.min(100, p + 8)
      setProgress(p)
      if (p >= 100) window.clearInterval(id)
    }, 140)
  }

  return (
    <div className="space-y-10 pb-16">
      <MotionSection title={t('reports.title')} kicker={t('reports.subtitle')}>
        <div className="flex flex-wrap gap-3">
          <motion.button
            whileHover={{ y: -1 }}
            type="button"
            onClick={runExport}
            className="rounded-xl border border-electric/35 bg-gradient-to-r from-electric/20 to-cyan-accent/18 px-4 py-2 text-xs font-semibold shadow-[0_16px_50px_rgba(79,140,255,.2)]"
          >
            <Share className="me-2 inline h-4 w-4" />
            {t('common.export')}
          </motion.button>
          <motion.button whileHover={{ y: -1 }} type="button" className="rounded-xl border border-[color:var(--border-strong)] px-4 py-2 text-xs font-semibold text-muted">
            <Printer className="me-2 inline h-4 w-4" />
            {t('common.print')}
          </motion.button>
        </div>
      </MotionSection>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <GlassCard glow>
          <div className="border-b border-[color:var(--border-muted)] px-6 py-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('reports.builder')}</p>
                <p className="font-display text-lg font-semibold">Drag reorder · kinetic layout</p>
              </div>
              <GripVertical className="h-5 w-5 text-muted" />
            </div>
            <Reorder.Group axis="y" values={sections} onReorder={setSections} className="mt-4 space-y-3">
              {sections.map((sec) => (
                <Reorder.Item key={sec} value={sec} dragElastic={0.08} whileDrag={{ scale: 1.02 }}>
                  <div className="flex cursor-grab items-center gap-3 rounded-2xl border border-[color:var(--border-default)] bg-[var(--bg-row)] px-4 py-3 active:cursor-grabbing">
                    <GripVertical className="h-5 w-5 text-muted" />
                    <FileText className="h-4 w-4 text-electric" />
                    <span className="text-sm">{sec}</span>
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('reports.progress')}</p>
              <div className="mt-3 h-2 w-64 overflow-hidden rounded-full bg-[var(--bg-track)] md:w-96">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-electric to-cyan-accent"
                  animate={{ width: `${progress}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                />
              </div>
            </div>
            <motion.div initial={false} animate={{ scale: progress === 100 ? [1, 1.05, 1] : 1 }} className="text-sm text-emerald">
              {progress === 100 ? 'Render complete' : 'Rendering…'}
            </motion.div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="space-y-4 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('reports.preview')}</p>
            <div className="relative overflow-hidden rounded-2xl border border-[color:var(--border-strong)] bg-[var(--bg-header-sticky)] shadow-inner">
              <motion.div
                className="pointer-events-none absolute inset-y-0 start-0 w-[40%] bg-gradient-to-r from-[rgb(79_140_255_/_12%)] to-transparent"
                animate={{ x: ['-20%', '120%'] }}
                transition={{ repeat: Infinity, duration: 4.4, ease: 'linear' }}
              />
              <div className="relative z-10 space-y-4 p-6">
                <div className="h-4 w-1/3 rounded-full bg-[color:var(--skeleton-line)]" />
                <div className="space-y-2">
                  <div className="h-3 w-full rounded-full bg-[color:var(--skeleton-line-soft)]" />
                  <div className="h-3 w-5/6 rounded-full bg-[color:var(--skeleton-line-muted)]" />
                  <div className="h-3 w-2/3 rounded-full bg-[color:var(--skeleton-line-muted)]" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 rounded-xl border border-[color:var(--border-soft)] bg-[var(--bg-row-soft)]" />
                  ))}
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('reports.templates')}</p>
              <div className="mt-3 grid gap-2 md:grid-cols-2">
                {templateLibrary.map((tpl) => (
                  <motion.button
                    key={tpl}
                    type="button"
                    whileHover={{ y: -2 }}
                    className="rounded-xl border border-[color:var(--border-default)] bg-[var(--bg-row-soft)] px-3 py-2 text-left text-sm text-muted hover:border-electric/35"
                  >
                    {tpl}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
