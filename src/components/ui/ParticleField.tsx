import { motion } from 'framer-motion'
import { useMemo } from 'react'

export function ParticleField({ density = 48 }: { density?: number }) {
  const specs = useMemo(
    () =>
      Array.from({ length: density }, (_, i) => ({
        id: i,
        x: `${(Math.sin(i * 1.7) * 43 + 50).toFixed(1)}%`,
        y: `${(Math.cos(i * 0.9) * 41 + 50).toFixed(1)}%`,
        duration: 9 + (i % 7) * 1.35,
        delay: (i % 11) * 0.2,
      })),
    [density],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="glow-blob absolute -top-28 left-[-10%] h-96 w-[520px] rounded-full bg-electric blur-3xl" />
      <div className="glow-blob absolute bottom-[-20%] right-[-14%] h-[420px] w-[560px] rounded-full bg-cyan-accent blur-[120px]" />
      {specs.map((dot) => (
        <motion.span
          key={dot.id}
          className="absolute h-1.5 w-1.5 rounded-full bg-[color:var(--particle-dot)]"
          style={{ left: dot.x, top: dot.y }}
          animate={{ opacity: [0.15, 0.95, 0.2], y: [-6, 8, -4], scale: [0.85, 1.2, 0.95] }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: dot.delay,
          }}
        />
      ))}
    </div>
  )
}
