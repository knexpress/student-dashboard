import { motion } from 'framer-motion'
import { KeyRound, Lock, Shield, UserSquare2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { GlassCard } from '../../components/ui/GlassCard'
import { MotionSection } from '../../components/ui/MotionSection'

const matrix = [
  { feature: 'Role assignment', administrator: true, supervisor: true, monitor: false },
  { feature: 'Student dossier', administrator: true, supervisor: true, monitor: true },
  { feature: 'Intervention authoring', administrator: true, supervisor: true, monitor: false },
  { feature: 'PDF export vault', administrator: true, supervisor: false, monitor: false },
  { feature: 'Audit timelines', administrator: true, supervisor: false, monitor: true },
]

export function RolesPage() {
  const { t } = useTranslation()

  return (
    <div className="space-y-10 pb-16">
      <MotionSection title={t('roles.title')} kicker={t('roles.audit')}>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <Lock className="h-4 w-4 text-amber" />
          Zero-standing privilege · ephemeral elevation
        </div>
      </MotionSection>

      <div className="grid gap-6 lg:grid-cols-3">
        {([
          ['administrator', UserSquare2, 'FULL'],
          ['supervisor', Shield, 'MOD'],
          ['monitor', KeyRound, 'OBS'],
        ] as const).map(([key, Icon, tier], idx) => (
          <GlassCard key={key} delay={idx * 0.05} glow>
            <motion.div layout className="space-y-3 p-6" whileHover={{ y: -3 }}>
              <Icon className="h-8 w-8 text-electric" />
              <p className="text-xs uppercase tracking-[0.2em] text-muted">{tier}</p>
              <p className="font-display text-xl font-semibold text-soft-white">
                {t(`roles.${key}`)}
              </p>
              <p className="text-xs text-muted">Animated access surface · rotates every governance cycle</p>
            </motion.div>
          </GlassCard>
        ))}
      </div>

      <GlassCard>
        <div className="overflow-x-auto border-b border-[color:var(--border-muted)] px-6 py-5">
          <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('roles.activity')}</p>
          <p className="font-display text-lg font-semibold">Permission matrix · live ribbons</p>
          <table className="mt-6 w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-[0.16em] text-muted">
                <th className="pb-4 pe-6">Capability</th>
                <th className="pb-4 pe-6">{t('roles.administrator')}</th>
                <th className="pb-4 pe-6">{t('roles.supervisor')}</th>
                <th className="pb-4">{t('roles.monitor')}</th>
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, i) => (
                <motion.tr
                  key={row.feature}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-t border-[color:var(--border-faint)]"
                >
                  <td className="py-4 pe-6 text-soft-white">{row.feature}</td>
                  {[row.administrator, row.supervisor, row.monitor].map((cell, ci) => (
                    <td key={ci} className="py-4 pe-6">
                      <motion.span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-xl border ${cell ? 'border-emerald/40 bg-emerald/12 text-emerald shadow-[0_0_26px_rgb(24_195_126_/_18%)]' : 'border-[color:var(--border-strong)] bg-[var(--bg-card-solid)] text-muted'}`}
                        animate={cell ? { scale: [1, 1.08, 1] } : {}}
                        transition={{ repeat: Infinity, duration: 4.5, delay: i * 0.2 + ci * 0.1 }}
                      >
                        {cell ? '✓' : '—'}
                      </motion.span>
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-4 p-6 lg:grid-cols-3">
          {['Session sealed', 'MFA uplift', 'Device posture ok'].map((evt, idx) => (
            <motion.div key={evt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 * idx }} className="rounded-2xl border border-[color:var(--border-soft)] bg-[var(--bg-row-soft)] px-4 py-3 text-sm">
              <p className="font-semibold text-soft-white">{evt}</p>
              <p className="text-xs text-muted">Audit hash · rolling 24h</p>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
