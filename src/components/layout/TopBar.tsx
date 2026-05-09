import { motion } from 'framer-motion'
import { Bell, Command, LogOut, Search, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../context/AuthContext'
import { useNotifications } from '../../context/NotificationsContext'
import { STORAGE_LANG } from '../../i18n'

export function TopBar({
  onOpenAlerts,
  onOpenOnboarding,
}: {
  onOpenAlerts: () => void
  onOpenOnboarding: () => void
}) {
  const { t, i18n } = useTranslation()
  const { logout, email } = useAuth()
  const { pushToast } = useNotifications()

  const toggleLang = async () => {
    const next = i18n.language === 'ar' ? 'en' : 'ar'
    await i18n.changeLanguage(next)
    localStorage.setItem(STORAGE_LANG, next)
    pushToast({
      severity: 'neutral',
      title: 'Locale switched',
      body: next === 'ar' ? 'تم تفعيل الواجهة العربية' : 'English interface active',
      timeLabel: 'now',
    })
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[rgb(148_163_184_/_10%)] bg-[rgb(11_16_32_/_65%)] backdrop-blur-2xl">
      <div className="flex flex-wrap items-center gap-3 px-4 py-4 md:px-6">
        <div className="relative flex min-w-[220px] flex-1 items-center gap-2 rounded-2xl border border-[rgb(148_163_184_/_14%)] bg-[rgb(18_26_47_/_55%)] px-3 py-2 shadow-inner">
          <Search className="h-4 w-4 text-muted" />
          <input
            className="w-full bg-transparent text-sm text-soft-white outline-none placeholder:text-muted"
            placeholder={t('common.search')}
            aria-label={t('common.search')}
          />
          <div className="hidden items-center gap-1 rounded-lg border border-[rgb(148_163_184_/_16%)] px-2 py-1 text-[11px] text-muted md:flex">
            <Command className="h-3.5 w-3.5" />
            K
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 md:ms-auto">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenOnboarding}
            className="inline-flex items-center gap-2 rounded-xl border border-[rgb(79_140_255_/_25%)] bg-gradient-to-r from-[rgb(79_140_255_/_15%)] to-[rgb(0_210_255_/_10%)] px-3 py-2 text-xs font-semibold text-soft-white shadow-[0_12px_40px_rgba(79,140,255,.18)]"
          >
            <Sparkles className="h-4 w-4 text-cyan-accent" />
            {t('empty.cta')}
          </motion.button>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-2 rounded-xl border border-[rgb(148_163_184_/_16%)] px-3 py-2 text-xs font-semibold text-muted transition hover:border-electric/35 hover:text-soft-white"
          >
            EN / العربية
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={onOpenAlerts}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgb(148_163_184_/_16%)] bg-[rgb(18_26_47_/_75%)] text-soft-white hover:border-electric/35"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -end-1 h-2 w-2 rounded-full bg-amber shadow-[0_0_22px_rgb(255_181_71_/_80%)]" />
          </motion.button>

          <div className="hidden items-center gap-2 rounded-2xl border border-[rgb(148_163_184_/_16%)] bg-[rgb(18_26_47_/_60%)] px-3 py-2 text-xs text-muted md:flex">
            <div className="text-end">
              <p className="font-semibold text-soft-white">{email ?? 'Director'}</p>
              <p className="text-[11px]">{t('roles.supervisor')}</p>
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            onClick={() => {
              logout()
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[rgb(255_90_107_/_30%)] bg-[rgb(255_90_107_/_8%)] px-3 py-2 text-xs font-semibold text-red-alert hover:border-red-alert/55"
          >
            <LogOut className="h-4 w-4" />
            {t('common.signOut')}
          </motion.button>
        </div>
      </div>
    </header>
  )
}
