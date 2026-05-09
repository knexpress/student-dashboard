import { AnimatePresence, motion } from 'framer-motion'
import {
  AlarmClock,
  BellRing,
  CircleDot,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useNotifications } from '../../context/NotificationsContext'

export function AlertPanel({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { t } = useTranslation()
  const { feed } = useNotifications()

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close alerts"
            className="fixed inset-0 z-[70] bg-[color:var(--overlay-scrim-soft)] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: 420, opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 420, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}
            className="fixed top-0 end-0 z-[75] flex h-full w-[min(420px,100%)] flex-col border-s border-[color:var(--border-strong)] bg-[var(--bg-alert-panel)] shadow-float backdrop-blur-2xl"
          >
            <div className="flex items-start justify-between border-b border-[color:var(--border-soft)] px-6 py-5">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.26em] text-muted">
                  {t('common.alertsCenter')}
                </p>
                <h3 className="font-display text-lg font-semibold text-soft-white">
                  Intelligence signals
                </h3>
                <div className="flex items-center gap-2 rounded-full bg-[rgb(79_140_255_/_10%)] px-3 py-1 text-[11px] text-cyan-accent">
                  <BellRing className="h-3.5 w-3.5" />
                  Sliding alert rail · prioritized
                </div>
              </div>
              <button
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[color:var(--border-strong)] text-muted hover:bg-[var(--bg-track)]"
                onClick={onClose}
                aria-label={t('common.close')}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-auto px-4 py-6">
              {feed.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  className="glass-panel relative overflow-hidden rounded-2xl border border-[color:var(--border-default)] p-4"
                >
                  <div className="flex gap-3">
                    <motion.div
                      animate={{ rotate: [0, 8, -6, 0] }}
                      transition={{ repeat: Infinity, duration: 7 + idx }}
                      className="rounded-xl border border-[color:var(--border-soft)] bg-[var(--bg-icon-wrap)] p-2 text-electric shadow-inner"
                    >
                      {item.severity === 'warning' ? (
                        <AlarmClock className="h-4 w-4" />
                      ) : item.severity === 'success' ? (
                        <ShieldCheck className="h-4 w-4 text-emerald" />
                      ) : (
                        <CircleDot className="h-4 w-4" />
                      )}
                    </motion.div>
                    <div className="space-y-1">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                        {item.timeLabel}
                      </p>
                      <h4 className="font-semibold text-soft-white">{item.title}</h4>
                      <p className="text-sm text-muted">{item.body}</p>
                    </div>
                  </div>
                  <motion.span
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[rgb(0_210_255_/_65%)] to-transparent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 3.8 }}
                  />
                </motion.article>
              ))}
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}
