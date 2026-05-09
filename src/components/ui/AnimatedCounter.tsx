import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { useEffect } from 'react'

type Props = {
  value: number
  suffix?: string
  className?: string
}

export function AnimatedCounter({ value, suffix = '', className = '' }: Props) {
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, (v) =>
    `${Math.round(v).toLocaleString()}${suffix}`,
  )

  useEffect(() => {
    const ctrl = animate(mv, value, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    })
    return () => ctrl.stop()
  }, [mv, value])

  return <motion.span className={className}>{rounded}</motion.span>
}
