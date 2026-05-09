import type { CSSProperties } from 'react'

/** Shared Recharts tooltip — respects light/dark via CSS variables */
export const chartTooltipStyle: CSSProperties = {
  backgroundColor: 'var(--chart-tooltip-bg)',
  border: '1px solid var(--chart-tooltip-border)',
  borderRadius: 12,
  color: 'var(--color-soft-white)',
  fontSize: 12,
}
