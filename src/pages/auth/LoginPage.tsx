import { AnimatePresence, motion } from 'framer-motion'
import { Cpu, Eye, EyeOff, Fingerprint, Languages, Moon, Shield, Sun } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { ParticleField } from '../../components/ui/ParticleField'
import { STORAGE_LANG } from '../../i18n'

export function LoginPage() {
  const { t, i18n } = useTranslation()
  const { login } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const [email, setEmail] = useState('operations@smes.edu')
  const [password, setPassword] = useState('demo-secure-pass')
  const [remember, setRemember] = useState(true)
  const [showPw, setShowPw] = useState(false)
  const [busy, setBusy] = useState(false)
  const [successPulse, setSuccessPulse] = useState(false)

  const swapLang = async () => {
    const next = i18n.language === 'ar' ? 'en' : 'ar'
    await i18n.changeLanguage(next)
    localStorage.setItem(STORAGE_LANG, next)
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    try {
      await login(email, password, remember)
      setSuccessPulse(true)
      await new Promise((r) => setTimeout(r, 650))
      navigate('/dashboard', { replace: true })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div dir={i18n.dir()} className="relative flex min-h-screen items-center overflow-hidden px-4 py-10">
      <ParticleField />

      <div className="pointer-events-none absolute inset-0">
        <motion.div
          aria-hidden
          className="absolute inset-y-[-30%] start-[-10%] w-[540px] rounded-full bg-electric blur-[160px]"
          animate={{ rotate: [0, 22, -14, 0], scale: [0.94, 1.04, 0.98], opacity: [0.42, 0.65, 0.45] }}
          transition={{ repeat: Infinity, duration: 16 }}
        />
        <motion.div
          aria-hidden
          className="absolute bottom-[-25%] end-[-8%] h-[420px] w-[520px] rounded-full bg-cyan-accent blur-[160px]"
          animate={{ y: [0, -30, 10, 0], opacity: [0.25, 0.5, 0.32] }}
          transition={{ repeat: Infinity, duration: 13 }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto grid w-[min(1100px,100%)] gap-12 rounded-[32px] border border-[color:var(--border-default)] bg-[var(--bg-login-shell)] p-6 backdrop-blur-3xl lg:grid-cols-[1.08fr_.92fr]"
      >
        <div className="relative overflow-hidden rounded-3xl border border-[color:var(--border-soft)] bg-gradient-to-br from-[rgb(79_140_255_/_12%)] via-[color:var(--login-gradient-via)] to-[rgb(0_210_255_/_10%)] p-8 lg:p-10">
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{
              boxShadow:
                successPulse ?
                  'inset 0 0 0 1px rgba(79,140,255,.45)'
                : 'inset 0 0 0 1px rgba(148,163,184,.12)',
            }}
            animate={successPulse ? { opacity: [0.4, 1, 0.6], scale: [1, 1.01, 1] } : {}}
          />
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
                className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-cyan-accent shadow-[0_18px_60px_rgb(79_140_255_/_45%)]"
              >
                <motion.span
                  className="absolute inset-[2px] rounded-[14px] border border-soft-white/20"
                  animate={{ rotateZ: [0, 360] }}
                  transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
                />
                <Cpu className="relative h-7 w-7 text-navy-deep" />
              </motion.div>
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.32em] text-muted">
                  {t('app.name')}
                </p>
                <h1 className="font-display text-3xl font-semibold leading-snug md:text-[34px] text-gradient">
                  {t('auth.welcome')}
                </h1>
                <p className="max-w-md text-[15px] text-muted">{t('auth.subtitle')}</p>
              </div>
              <motion.div layout className="flex flex-wrap gap-3">
                {[t('auth.secureIndicators.0'), t('auth.secureIndicators.1'), t('auth.secureIndicators.2')].map(
                  (label, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + idx * 0.05 }}
                      className="rounded-full border border-[rgb(79_140_255_/_30%)] bg-[var(--bg-login-shell)] px-3 py-1 text-[11px] text-soft-white shadow-inner flex items-center gap-2"
                    >
                      <Shield className="h-3.5 w-3.5 text-cyan-accent" />
                      {label}
                    </motion.span>
                  ),
                )}
              </motion.div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <motion.button
                type="button"
                onClick={toggleTheme}
                whileHover={{ y: -1 }}
                aria-label={theme === 'dark' ? t('theme.switchLight') : t('theme.switchDark')}
                className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--border-accent)] bg-[var(--bg-card-solid)] px-3 py-2 text-xs font-semibold text-soft-white"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4 text-amber" /> : <Moon className="h-4 w-4 text-electric" />}
                {theme === 'dark' ? t('theme.light') : t('theme.dark')}
              </motion.button>
              <motion.button
                type="button"
                onClick={swapLang}
                whileHover={{ y: -1 }}
                className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--border-accent)] bg-[var(--bg-card-solid)] px-3 py-2 text-xs font-semibold text-soft-white"
              >
                <Languages className="h-4 w-4 text-electric" />
                {t('auth.language')}
              </motion.button>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="glass-panel rounded-2xl border border-[color:var(--border-strong)] p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-muted">
                {t('common.biometricPulse')}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <motion.div
                  animate={{ scale: [1, 1.08, 1], boxShadow: ['0 0 0 rgba(0,210,255,0)', '0 0 30px rgba(0,210,255,.45)', '0 0 0 rgba(0,210,255,0)'] }}
                  transition={{ repeat: Infinity, duration: 2.6 }}
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[rgb(0_210_255_/_35%)] bg-[rgb(0_210_255_/_10%)]"
                >
                  <Fingerprint className="h-8 w-8 text-cyan-accent" />
                </motion.div>
                <p className="text-sm text-muted">{t('auth.biometricHint')}</p>
              </div>
            </div>
            <div className="glass-panel overflow-hidden rounded-2xl border border-[color:var(--border-strong)] p-0">
              <div className="relative h-full min-h-[140px]">
                <motion.div
                  className="absolute inset-x-10 top-0 h-32 bg-gradient-to-b from-[rgb(79_140_255_/_45%)] to-transparent opacity-70"
                  animate={{ y: ['-120%', '120%'] }}
                  transition={{ repeat: Infinity, duration: 4.2, ease: 'linear' }}
                />
                <div className="relative z-10 space-y-2 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-muted">Live graph</p>
                  <div className="h-24 rounded-xl border border-[color:var(--border-soft)] bg-[var(--bg-card-solid)] p-3">
                    <svg viewBox="0 0 240 80" className="h-full w-full">
                      <defs>
                        <linearGradient id="loginStroke" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#4F8CFF" />
                          <stop offset="100%" stopColor="#00D2FF" />
                        </linearGradient>
                      </defs>
                      <motion.path
                        d="M0 60 C 40 20, 80 80, 120 40 S 200 10, 240 50"
                        fill="none"
                        stroke="url(#loginStroke)"
                        strokeWidth="3"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.6, ease: 'easeInOut', repeat: Infinity, repeatDelay: 1.2 }}
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          className="relative space-y-6 rounded-3xl border border-[color:var(--border-default)] bg-[var(--bg-card-soft)] p-8 shadow-float backdrop-blur-2xl"
        >
          <AnimatePresence>
            {busy ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 rounded-3xl bg-[var(--bg-card-solid)] backdrop-blur-xl"
              >
                <motion.div
                  className="h-12 w-12 rounded-full border-2 border-electric/30 border-t-electric"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                />
                <p className="text-sm text-muted">Securing workspace…</p>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.2em] text-muted" htmlFor="email">
              {t('auth.email')}
            </label>
            <motion.input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              whileFocus={{ scale: 1.01 }}
              className="w-full rounded-2xl border border-[color:var(--border-strong)] bg-[var(--bg-input-alt)] px-4 py-3 text-sm text-soft-white outline-none ring-0 transition focus:border-electric/50"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.2em] text-muted" htmlFor="password">
              {t('auth.password')}
            </label>
            <div className="relative">
              <motion.input
                id="password"
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                whileFocus={{ scale: 1.01 }}
                className="w-full rounded-2xl border border-[color:var(--border-strong)] bg-[var(--bg-input-alt)] px-4 py-3 pe-12 text-sm text-soft-white outline-none transition focus:border-electric/50"
                placeholder="••••••••"
              />
              <button
                type="button"
                aria-label={showPw ? 'Hide password' : 'Show password'}
                onClick={() => setShowPw((v) => !v)}
                className="absolute end-3 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-lg border border-transparent p-2 text-muted transition hover:border-[color:var(--border-hover)] hover:text-soft-white"
              >
                <motion.span key={showPw ? 'eye' : 'eyeoff'} initial={{ rotate: -10, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </motion.span>
              </button>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={remember}
            onClick={() => setRemember((v) => !v)}
            className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-transparent p-2 text-start text-sm text-muted transition hover:border-[color:var(--border-soft)] hover:bg-[var(--bg-hover-subtle)]"
          >
            <span
              className={`relative inline-flex h-7 w-12 items-center rounded-full border px-1 transition-colors ${remember ? 'border-electric/50 bg-[rgb(79_140_255_/_12%)]' : 'border-[color:var(--border-strong)] bg-[var(--bg-toggle)]'}`}
            >
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                className={`inline-block h-5 w-5 rounded-full shadow ${remember ? 'bg-electric' : 'bg-muted'}`}
                animate={{ x: remember ? (i18n.dir() === 'rtl' ? -22 : 22) : 0 }}
              />
            </span>
            {t('auth.remember')}
          </button>

          <motion.button
            type="submit"
            disabled={busy}
            whileHover={{ scale: busy ? 1 : 1.01 }}
            whileTap={{ scale: busy ? 1 : 0.99 }}
            className="group relative mt-4 w-full overflow-hidden rounded-2xl bg-gradient-to-r from-electric via-[#587bff] to-cyan-accent px-4 py-3 text-sm font-semibold text-navy-deep shadow-[0_18px_70px_rgba(79,140,255,.45)] disabled:opacity-60"
          >
            <motion.span
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,.45),transparent_45%)]"
              animate={{ opacity: [0.4, 0.9, 0.45] }}
              transition={{ repeat: Infinity, duration: 2.8 }}
            />
            <span className="relative z-10">{t('auth.signIn')}</span>
          </motion.button>

          <AnimatePresence>
            {successPulse ? (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center text-xs font-semibold text-emerald"
              >
                {t('auth.success')}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </motion.form>
      </motion.div>
    </div>
  )
}
