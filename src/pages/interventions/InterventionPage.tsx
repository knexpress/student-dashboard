import { motion } from 'framer-motion'
import { AlarmClock, CheckCircle2, MessageSquare, Shield } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GlassCard } from '../../components/ui/GlassCard'
import { MotionSection } from '../../components/ui/MotionSection'

const timeline = [
  { title: 'Supervisor briefing', body: 'Velocity strong · flag micro-delays on lab reports.', severity: 'success' },
  { title: 'Intervention scaffold', body: 'Pair with peer tutoring + calendar nudges.', severity: 'warning' },
  { title: 'Parent channel', body: 'Quarterly stewardship note drafted.', severity: 'neutral' },
] as const

export function InterventionPage() {
  const { t } = useTranslation()
  const [note, setNote] = useState('')

  return (
    <div className="space-y-10 pb-16">
      <MotionSection title={t('intervention.title')} kicker={t('intervention.subtitle')}>
        <p className="text-sm text-muted">Threaded narrative · auditable actions</p>
      </MotionSection>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <GlassCard glow>
          <div className="space-y-5 p-6">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-emerald" />
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('intervention.timeline')}</p>
                <p className="font-display text-lg font-semibold">Motion timeline</p>
              </div>
            </div>
            <div className="relative space-y-8 ps-3 before:absolute before:start-[9px] before:top-2 before:h-[calc(100%-16px)] before:w-[1px] before:bg-gradient-to-b before:from-electric/60 before:to-cyan-accent/10">
              {timeline.map((item, idx) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="relative flex gap-4"
                >
                  <span className="mt-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-[color:var(--border-accent)] bg-[var(--bg-icon-wrap)]">
                    <motion.span className={`h-2 w-2 rounded-full ${item.severity === 'success' ? 'bg-emerald shadow-[0_0_22px_rgb(24_195_126_/_60%)]' : item.severity === 'warning' ? 'bg-amber' : 'bg-electric'}`} layout />
                  </span>
                  <div className="flex-1 rounded-2xl border border-[color:var(--border-soft)] bg-[var(--bg-row-soft)] p-4">
                    <p className="font-semibold text-soft-white">{item.title}</p>
                    <p className="mt-2 text-sm text-muted">{item.body}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </GlassCard>

        <div className="space-y-4">
          <GlassCard>
            <div className="space-y-3 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-soft-white">
                <AlarmClock className="h-4 w-4 text-amber" />
                {t('intervention.reminders')}
              </div>
              <div className="space-y-2 text-sm text-muted">
                <p>Follow-up · tomorrow 10:15</p>
                <p>Supervisor sync · campus B</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard>
            <div className="space-y-3 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('intervention.tracker')}</p>
              {['Schedule lab walkthrough', 'Confirm transcript upload', 'Share PDF brief'].map((task, i) => (
                <motion.label key={task} className="flex cursor-pointer items-center gap-3 rounded-xl border border-[color:var(--border-soft)] bg-[var(--bg-card-solid)] px-3 py-2 text-sm hover:border-emerald/30" whileHover={{ x: i % 2 ? 4 : -4 }}>
                  <input type="checkbox" className="peer sr-only" defaultChecked={i === 2} />
                  <CheckCircle2 className={`h-4 w-4 ${i === 2 ? 'text-emerald' : 'text-muted'} peer-checked:text-emerald`} />
                  <span>{task}</span>
                </motion.label>
              ))}
            </div>
          </GlassCard>
          <motion.div layout className="glass-panel sticky top-28 rounded-2xl border border-[color:var(--border-accent)] p-4 shadow-float">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-soft-white">
              <MessageSquare className="h-4 w-4 text-electric" />
              Floating notes
            </div>
            <textarea
              className="h-36 w-full resize-none rounded-xl border border-[color:var(--border-default)] bg-[var(--bg-card-solid)] px-3 py-2 text-sm text-soft-white outline-none focus:border-electric/40"
              placeholder="Capture supervisor thoughts…"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </motion.div>
        </div>

        <GlassCard className="lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[color:var(--border-muted)] p-6">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('intervention.meetings')}</p>
              <p className="font-display text-lg font-semibold">Conversation cards</p>
            </div>
            <motion.button type="button" whileHover={{ y: -1 }} className="rounded-xl border border-electric/30 bg-gradient-to-r from-electric/15 to-cyan-accent/15 px-4 py-2 text-xs font-semibold">
              Draft meeting
            </motion.button>
          </div>
          <div className="grid gap-4 p-6 md:grid-cols-2">
            {[1, 2].map((i) => (
              <motion.div key={i} whileHover={{ y: -4 }} className="rounded-2xl border border-[color:var(--border-soft)] bg-[var(--bg-row-soft)] p-4">
                <p className="text-sm font-semibold text-soft-white">Meeting #{i}</p>
                <p className="text-xs text-muted">Supervisor narrative · SLA met</p>
                <div className="mt-4 h-[1px] w-full bg-gradient-to-r from-electric via-cyan-accent to-transparent" />
                <p className="mt-3 text-sm text-muted">Auto-transcribed · stored with hash</p>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
