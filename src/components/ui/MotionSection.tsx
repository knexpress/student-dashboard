import { motion } from 'framer-motion'
import type { PropsWithChildren } from 'react'
import { useTranslation } from 'react-i18next'

export function MotionSection({
  title,
  kicker,
  children,
}: PropsWithChildren<{ title: string; kicker?: string }>) {
  const { t } = useTranslation()
  return (
    <section className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {kicker ? (
          <p className="text-xs uppercase tracking-[0.24em] text-muted">
            {kicker}
          </p>
        ) : null}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-soft-white md:text-[28px]">
            {title}
          </h2>
          <motion.div
            className="flex items-center gap-2 rounded-full border border-[rgb(79_140_255_/_25%)] bg-[rgb(18_26_47_/_60%)] px-3 py-1 text-[11px] text-cyan-accent"
            animate={{
              opacity: [0.72, 1, 0.72],
              boxShadow: [
                '0 0 0 rgb(79 140 255 / 0%)',
                '0 0 26px rgb(79 140 255 / 30%)',
                '0 0 0 rgb(79 140 255 / 0%)',
              ],
            }}
            transition={{ repeat: Infinity, duration: 3.6 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
            </span>
            <span className="text-[var(--color-soft-white)]">{t('common.live')}</span>
          </motion.div>
        </div>
      </motion.div>
      {children}
    </section>
  )
}
