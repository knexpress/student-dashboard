import { AnimatePresence, motion } from 'framer-motion'
import { Cpu, Fingerprint, LayoutDashboard, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const STEPS = [
  {
    title: 'Academic sentinel',
    body: 'Kinetic dashboards narrate stewardship health with zero-latency toggles.',
    Icon: Cpu,
    accent: 'from-electric/25 via-midnight/40 to-transparent',
  },
  {
    title: 'Operational clarity',
    body: 'Executive lenses stack interventions, dossiers, and exports in coherent motion rails.',
    Icon: LayoutDashboard,
    accent: 'from-emerald/20 via-midnight/40 to-transparent',
  },
  {
    title: 'Trust fabric',
    body: 'Arabic RTL parity, biometric-ready metaphors, and audit-grade surfaces for institutions.',
    Icon: Fingerprint,
    accent: 'from-cyan-accent/22 via-midnight/40 to-transparent',
  },
] as const

export function OnboardingOverlay({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { t } = useTranslation()
  const [step, setStep] = useState(0)

  const current = STEPS[step]

  return (
    <AnimatePresence>
      {open ?
        <>
          <motion.button
            type="button"
            aria-label={t('empty.dismiss')}
            className="fixed inset-0 z-[90] bg-[color:var(--overlay-scrim-strong)] backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              localStorage.setItem('smes-onboarding', 'skipped')
              onClose()
            }}
          />

          <div className="pointer-events-none fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[10vh]">
            <motion.div
              role="dialog"
              aria-modal
              initial={{ y: '18%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '22%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 32 }}
              className="pointer-events-auto w-full max-w-xl rounded-[28px] border border-[color:var(--border-strong)] bg-[var(--bg-overlay-pill)] p-[1px] shadow-float backdrop-blur-xl"
            >
              <div className={`relative overflow-hidden rounded-[26px] bg-gradient-to-br ${current.accent}`}>
                <motion.div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_-10%,rgba(79,140,255,.85),transparent_45%)]"
                  animate={{ rotate: [0, 360] }}
                  transition={{ repeat: Infinity, duration: 32, ease: 'linear' }}
                />
                <div className="relative z-10 space-y-6 p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-2">
                      <p className="text-xs uppercase tracking-[0.24em] text-muted">{t('empty.title')}</p>
                      <h3 className="font-display text-2xl font-semibold text-soft-white">{current.title}</h3>
                      <p className="text-sm text-muted">{current.body}</p>
                    </div>
                    <motion.div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[color:var(--border-accent)] bg-[var(--bg-card-solid)] text-electric"
                      animate={{ rotate: [-3, 3, -2, 3] }}
                      transition={{ repeat: Infinity, duration: 6 }}
                    >
                      <current.Icon className="h-7 w-7" />
                    </motion.div>
                  </div>

                  <div className="flex gap-3">
                    {STEPS.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setStep(idx)}
                        className={`h-2 flex-1 rounded-full transition ${idx === step ? 'bg-gradient-to-r from-electric to-cyan-accent shadow-[0_0_26px_rgb(79_140_255_/_45%)]' : 'bg-[color:var(--skeleton-line)]'}`}
                        aria-label={`Step ${idx + 1}`}
                      />
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => {
                        localStorage.setItem('smes-onboarding', 'complete')
                        onClose()
                      }}
                      className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-electric to-cyan-accent px-5 py-3 text-xs font-semibold text-navy-deep shadow-[0_18px_60px_rgb(79_140_255_/_45%)]"
                    >
                      <Sparkles className="h-4 w-4" />
                      {t('empty.cta')}
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => setStep((s) => (s + 1) % STEPS.length)}
                      className="rounded-2xl border border-[color:var(--border-accent)] px-5 py-3 text-xs font-semibold text-muted hover:border-electric/35 hover:text-soft-white"
                    >
                      {t('common.next')}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        localStorage.setItem('smes-onboarding', 'skipped')
                        onClose()
                      }}
                      className="rounded-2xl border border-transparent px-5 py-3 text-xs font-semibold text-muted hover:text-soft-white"
                    >
                      {t('empty.dismiss')}
                    </button>
                  </div>

                  <p className="text-xs text-muted">{t('empty.hintAi')}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      : null}
    </AnimatePresence>
  )
}
