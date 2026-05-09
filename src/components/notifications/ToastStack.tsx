import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  ShieldAlert,
  X,
} from 'lucide-react'
import { useNotifications } from '../../context/NotificationsContext'
import type { Severity } from './toast-types'

const tone: Record<
  Severity,
  { border: string; icon: typeof Info; fg: string; bg: string }
> = {
  neutral: {
    border: 'border-[rgb(79_140_255_/_30%)]',
    icon: Info,
    fg: 'text-electric',
    bg: 'from-[rgb(79_140_255_/_12%)] to-transparent',
  },
  success: {
    border: 'border-[rgb(24_195_126_/_35%)]',
    icon: CheckCircle2,
    fg: 'text-emerald',
    bg: 'from-[rgb(24_195_126_/_12%)] to-transparent',
  },
  warning: {
    border: 'border-[rgb(255_181_71_/_40%)]',
    icon: AlertTriangle,
    fg: 'text-amber',
    bg: 'from-[rgb(255_181_71_/_14%)] to-transparent',
  },
  danger: {
    border: 'border-[rgb(255_90_107_/_40%)]',
    icon: ShieldAlert,
    fg: 'text-red-alert',
    bg: 'from-[rgb(255_90_107_/_12%)] to-transparent',
  },
}

export function ToastStack({ dir }: { dir: 'ltr' | 'rtl' }) {
  const { toasts, dismissToast } = useNotifications()
  const anchor = dir === 'rtl' ? 'left-4' : 'right-4'

  return (
    <div
      className={`pointer-events-none fixed bottom-6 z-[80] flex w-[min(420px,92vw)] flex-col gap-3 ${anchor}`}
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const palette = tone[toast.severity]
          const Icon = palette.icon
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{
                opacity: 0,
                x: dir === 'rtl' ? -40 : 40,
                y: 22,
              }}
              animate={
                toast.visible
                  ? { opacity: 1, x: 0, y: 0 }
                  : {
                      opacity: 0,
                      x: dir === 'rtl' ? -18 : 18,
                      scale: 0.96,
                    }
              }
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="pointer-events-auto"
            >
              <div
                className={`glass-panel glass-border-glow relative overflow-hidden rounded-2xl border ${palette.border} bg-gradient-to-br ${palette.bg} p-4 shadow-float`}
              >
                <motion.div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgb(0_210_255_/_45%)] to-transparent"
                  animate={{ opacity: [0.2, 0.95, 0.25] }}
                  transition={{ repeat: Infinity, duration: 2.4 }}
                />
                <div className="flex gap-3">
                  <motion.div
                    animate={{ rotate: [0, 4, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 6 }}
                    className={`mt-0.5 rounded-xl border border-[color:var(--border-hover)] bg-[var(--bg-icon-wrap)] p-2 shadow-inner`}
                  >
                    <Icon className={`h-4 w-4 ${palette.fg}`} aria-hidden />
                  </motion.div>
                  <div className="flex-1 space-y-1">
                    <p className="text-xs uppercase tracking-[0.16em] text-muted">
                      {toast.timeLabel}
                    </p>
                    <p className="font-display text-sm font-semibold text-soft-white">
                      {toast.title}
                    </p>
                    <p className="text-sm text-muted">{toast.body}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => dismissToast(toast.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[color:var(--border-strong)] text-muted transition-colors hover:bg-[var(--bg-track)] hover:text-soft-white"
                    aria-label="Dismiss notification"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
