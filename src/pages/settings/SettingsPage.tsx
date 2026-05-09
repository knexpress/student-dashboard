import { motion } from 'framer-motion'
import {
  Activity,
  BatteryCharging,
  BellRing,
  CloudCog,
  Database,
  Globe2,
  MessageSquarePlus,
  Palette,
  Shield,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GlassCard } from '../../components/ui/GlassCard'
import { MotionSection } from '../../components/ui/MotionSection'

function Toggle({
  checked,
  dir,
  onChange,
}: {
  checked: boolean
  dir: 'ltr' | 'rtl'
  onChange: () => void
}) {
  const dx = checked ? (dir === 'rtl' ? -24 : 24) : 0
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative inline-flex h-8 w-14 items-center rounded-full border px-1 transition-colors ${
        checked ? 'border-emerald/50 bg-emerald/12' : 'border-[rgb(148_163_184_/_25%)] bg-[rgb(11_16_32_/_90%)]'
      }`}
    >
      <motion.span
        layout
        className={`h-6 w-6 rounded-full shadow ${checked ? 'bg-emerald' : 'bg-muted'}`}
        animate={{ x: dx }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      />
    </button>
  )
}

export function SettingsPage() {
  const { t, i18n } = useTranslation()
  const dir = i18n.dir() as 'ltr' | 'rtl'
  const [dense, setDense] = useState(true)
  const [notify, setNotify] = useState(true)
  const [soc, setSoc] = useState(false)
  const [storage, setStorage] = useState(42)

  useEffect(() => {
    const id = window.setInterval(() => {
      setStorage((s) => (s >= 94 ? 36 : s + 4))
    }, 4200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="space-y-10 pb-16">
      <MotionSection title={t('settings.title')} kicker={t('settings.security')}>
        <p className="text-sm text-muted">{t('settings.subtitle')}</p>
      </MotionSection>

      <div className="grid gap-6 xl:grid-cols-3">
        <GlassCard glow>
          <div className="space-y-4 p-6">
            <Globe2 className="h-6 w-6 text-electric" />
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('settings.language')}</p>
            <p className="text-sm text-muted">{i18n.language === 'ar' ? 'العربية' : 'English'}</p>
            <p className="text-xs text-muted">RTL adaptive · professional Arabic typography</p>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between p-6">
            <div>
              <Palette className="h-6 w-6 text-cyan-accent" />
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-muted">{t('settings.theme')}</p>
              <p className="text-sm text-muted">Elevated hierarchy · kinetic density</p>
            </div>
            <Toggle dir={dir} checked={dense} onChange={() => setDense((v) => !v)} />
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between p-6">
            <div>
              <BellRing className="h-6 w-6 text-amber" />
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-muted">{t('settings.notifications')}</p>
              <MessageSquarePlus className="mt-3 h-5 w-5 text-muted" />
            </div>
            <Toggle dir={dir} checked={notify} onChange={() => setNotify((v) => !v)} />
          </div>
          <button
            type="button"
            onClick={() => setSoc((v) => !v)}
            className="flex w-full items-center justify-between border-t border-[rgb(148_163_184_/_10%)] px-6 py-4 text-xs text-muted"
          >
            SOC mirror channel
            <Toggle dir={dir} checked={soc} onChange={() => setSoc((v) => !v)} />
          </button>
        </GlassCard>
      </div>

      <GlassCard className="overflow-hidden">
        <div className="grid gap-6 p-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BatteryCharging className="h-7 w-7 text-emerald" />
              <div>
                <p className="font-display text-xl font-semibold">System vitality</p>
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{t('settings.database')} · edge</p>
              </div>
            </div>
            <div className="rounded-2xl border border-[rgb(148_163_184_/_12%)] bg-[rgb(11_16_32_/_70%)] p-4">
              <div className="flex items-center justify-between text-xs text-muted">
                <span>CPU · sustained</span>
                <motion.span animate={{ opacity: [0.4, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2 }}>
                  62%
                </motion.span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[rgb(18_26_47_/_80%)]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-emerald via-electric to-cyan-accent"
                  animate={{ width: ['54%', '66%', '59%'] }}
                  transition={{ repeat: Infinity, duration: 9 }}
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {[
                { label: 'Backups nightly', Icon: CloudCog },
                { label: 'WORM attest', Icon: Shield },
                { label: 'Query fan-out', Icon: Database },
              ].map((item) => (
                <motion.div key={item.label} whileHover={{ y: -2 }} className="rounded-xl border border-[rgb(148_163_184_/_12%)] bg-[rgb(18_26_47_/_55%)] p-4 text-xs text-muted">
                  <item.Icon className="mb-3 h-5 w-5 text-electric" />
                  {item.label}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-5 rounded-3xl border border-[rgb(148_163_184_/_14%)] bg-[rgb(11_16_32_/_55%)] p-6 shadow-inner">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">Hot storage pacing</p>
            <Activity className="h-12 w-12 text-red-alert opacity-85" />
            <p className="font-display text-4xl font-semibold">{storage}%</p>
            <p className="text-xs text-muted">Predictive rollover enabled · glacier tier cool-down in 72h.</p>
            <div className="h-36 rounded-2xl border border-[rgb(148_163_184_/_14%)] bg-[radial-gradient(circle_at_20%_20%,rgba(79,140,255,.25),transparent_45%),linear-gradient(120deg,rgba(0,210,255,.12),transparent)]" />
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
