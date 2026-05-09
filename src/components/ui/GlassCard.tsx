import { motion } from 'framer-motion'
import type { PropsWithChildren } from 'react'

type GlassCardProps = PropsWithChildren<{
  className?: string
  delay?: number
  glow?: boolean
}>

export function GlassCard({
  children,
  className = '',
  delay = 0,
  glow = false,
}: GlassCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 22, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ type: 'spring', stiffness: 120, damping: 22, delay }}
      whileHover={{
        y: -4,
        boxShadow: glow
          ? '0 26px 120px rgba(79,140,255,.25)'
          : '0 20px 70px rgba(15,23,42,.45)',
      }}
      className={`glass-panel glass-border-glow relative overflow-hidden rounded-2xl shadow-[var(--shadow-glass)] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-40 mesh-bg" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
