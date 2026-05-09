import { motion } from 'framer-motion'
import { Menu } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useNotifications } from '../../context/NotificationsContext'
import { AlertPanel } from '../notifications/AlertPanel'
import { ToastStack } from '../notifications/ToastStack'
import { PageTransition } from '../routing/PageTransition'
import { OnboardingOverlay } from '../../pages/onboarding/OnboardingOverlay'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

export function AppShell({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation()
  const dir = i18n.dir() as 'ltr' | 'rtl'
  const { panelOpen, setPanelOpen } = useNotifications()

  const [collapsed, setCollapsed] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem('smes-onboarding')) {
      window.setTimeout(() => setGuideOpen(true), 500)
    }
  }, [])

  return (
    <div dir={dir} className="flex min-h-screen text-soft-white">
      <div className="pointer-events-none fixed inset-0 -z-10 mesh-bg opacity-95" />

      <div className="hidden lg:block">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
      </div>

      {mobileNav ? (
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          className="fixed inset-y-0 start-0 z-40 lg:hidden"
        >
          <div className="h-full shadow-float">
            <Sidebar
              collapsed={false}
              onToggle={() => setMobileNav(false)}
              onNavigate={() => setMobileNav(false)}
            />
          </div>
          <button
            type="button"
            className="absolute inset-y-0 -end-[100vw] w-screen bg-[color:var(--overlay-scrim-soft)] backdrop-blur-sm"
            aria-label="Close navigation"
            onClick={() => setMobileNav(false)}
          />
        </motion.div>
      ) : null}

      <div className="relative flex min-h-screen flex-1 flex-col overflow-hidden">
        <div className="flex items-center gap-3 border-b border-[color:var(--border-muted)] px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileNav(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--border-default)]"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">SMES</p>
            <p className="font-display text-lg font-semibold">{dir === 'rtl' ? 'مساحة العمل' : 'Workspace'}</p>
          </div>
        </div>

        <TopBar onOpenAlerts={() => setPanelOpen(true)} onOpenOnboarding={() => setGuideOpen(true)} />

        <main className="relative flex-1 overflow-y-auto px-4 pb-16 pt-8 md:px-8 lg:px-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <PageTransition>{children}</PageTransition>
          </motion.div>
        </main>
      </div>

      <ToastStack dir={dir} />
      <AlertPanel open={panelOpen} onClose={() => setPanelOpen(false)} />
      <OnboardingOverlay open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  )
}
