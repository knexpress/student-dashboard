import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  BrainCircuit,
  ClipboardList,
  LayoutDashboard,
  LineChart,
  ScrollText,
  Settings2,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/dashboard', key: 'nav.dashboard', icon: LayoutDashboard },
  { to: '/students', key: 'nav.students', icon: Users },
  { to: '/academic', key: 'nav.academic', icon: LineChart },
  { to: '/classification', key: 'nav.classification', icon: BrainCircuit },
  { to: '/interventions', key: 'nav.interventions', icon: ClipboardList },
  { to: '/reports', key: 'nav.reports', icon: ScrollText },
  { to: '/roles', key: 'nav.roles', icon: ShieldCheck },
  { to: '/analytics', key: 'nav.analytics', icon: Activity },
  { to: '/settings', key: 'nav.settings', icon: Settings2 },
] as const

export function Sidebar({
  collapsed,
  onToggle,
  onNavigate,
}: {
  collapsed: boolean
  onToggle: () => void
  onNavigate?: () => void
}) {
  const { t } = useTranslation()

  return (
    <motion.aside
      layout
      className="relative z-20 flex h-full flex-col border-e border-[color:var(--border-soft)] bg-[var(--bg-shell)] backdrop-blur-2xl"
      animate={{ width: collapsed ? 88 : 280 }}
      transition={{ type: 'spring', stiffness: 260, damping: 34 }}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-6">
        <motion.div
          layout
          className="flex items-center gap-3 ps-1"
          whileHover={{ scale: 1.02 }}
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-cyan-accent shadow-[0_12px_40px_rgba(79,140,255,.45)]">
            <motion.span
              className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.45),transparent_55%)]"
              animate={{ opacity: [0.35, 0.9, 0.45] }}
              transition={{ repeat: Infinity, duration: 3.2 }}
            />
            <span className="font-display text-lg font-bold text-navy-deep">S</span>
          </div>
          <AnimatePresence initial={false}>
            {!collapsed ? (
              <motion.div
                key="brand"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-1"
              >
                <p className="font-display text-sm font-semibold text-soft-white">
                  SMES
                </p>
                <p className="text-[11px] text-muted">{t('app.tagline')}</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
        <button
          type="button"
          onClick={onToggle}
          className="hidden h-9 w-9 items-center justify-center rounded-xl border border-[color:var(--border-strong)] text-muted transition hover:border-electric/40 hover:text-soft-white lg:inline-flex"
          aria-label="Toggle navigation"
        >
          <motion.span
            animate={{ rotate: collapsed ? 180 : 0 }}
            className="text-lg"
          >
            ‹
          </motion.span>
        </button>
      </div>

      <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 pb-6">
        {links.map((link) => {
          const Icon = link.icon
          return (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => onNavigate?.()}
              className={({ isActive }) =>
                [
                  'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all',
                  isActive
                    ? 'bg-gradient-to-r from-[rgb(79_140_255_/_18%)] to-[rgb(0_210_255_/_10%)] text-soft-white shadow-[0_12px_40px_rgba(79,140,255,.18)]'
                    : 'text-muted hover:bg-[var(--bg-sidebar-hover)] hover:text-soft-white',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl border border-[rgb(79_140_255_/_35%)]"
                      transition={{ type: 'spring', stiffness: 320, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-[color:var(--border-soft)] bg-[var(--bg-sidebar-icon)] text-electric shadow-inner group-hover:border-electric/40">
                    <Icon className="h-4 w-4" />
                  </span>
                  <AnimatePresence initial={false}>
                    {!collapsed ? (
                      <motion.span
                        key="label"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -6 }}
                        className="relative z-10 font-medium"
                      >
                        {t(link.key)}
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </>
              )}
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-[color:var(--border-muted)] px-4 py-4">
        <div className="glass-panel rounded-2xl border border-[color:var(--border-default)] p-3 text-xs text-muted">
          <p className="font-semibold text-soft-white">Edge node</p>
          <p className="mt-1 leading-relaxed">
            TLS + session rotation · predictive cache warm
          </p>
        </div>
      </div>
    </motion.aside>
  )
}
