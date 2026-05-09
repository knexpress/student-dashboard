/* Context files export hooks alongside providers (react-refresh convention). */
/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Severity } from '../components/notifications/toast-types'

export type AppNotification = {
  id: string
  severity: Severity
  title: string
  body: string
  timeLabel: string
}

type NotificationsContextValue = {
  toasts: Array<AppNotification & { visible: boolean }>
  pushToast: (
    toast: Omit<AppNotification, 'id'> & { id?: string },
  ) => void
  dismissToast: (id: string) => void
  panelOpen: boolean
  setPanelOpen: (open: boolean) => void
  feed: AppNotification[]
}

const NotificationsContext = createContext<NotificationsContextValue | null>(null)

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<
    Array<AppNotification & { visible: boolean }>
  >([])
  const [panelOpen, setPanelOpen] = useState(false)
  const [feed, setFeed] = useState<AppNotification[]>([
    {
      id: 'seed-1',
      severity: 'warning',
      title: 'Academic stress heatmap',
      body: 'Cluster detected in engineering cohort — review interventions.',
      timeLabel: '12m ago',
    },
    {
      id: 'seed-2',
      severity: 'success',
      title: 'Scholarship milestone',
      body: '87% of sponsored students above 3.2 GPA this term.',
      timeLabel: '1h ago',
    },
  ])

  const pushToast = useCallback(
    (toast: Omit<AppNotification, 'id'> & { id?: string }) => {
      const id = toast.id ?? crypto.randomUUID()
      const next: AppNotification & { visible: boolean } = {
        id,
        severity: toast.severity,
        title: toast.title,
        body: toast.body,
        timeLabel: toast.timeLabel,
        visible: true,
      }
      setToasts((prev) => [...prev, next])
      setFeed((prev) => [
        {
          id,
          severity: toast.severity,
          title: toast.title,
          body: toast.body,
          timeLabel: toast.timeLabel,
        },
        ...prev,
      ])
      window.setTimeout(() => {
        setToasts((prev) =>
          prev.map((t) => (t.id === id ? { ...t, visible: false } : t)),
        )
        window.setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id))
        }, 420)
      }, 5200)
    },
    [],
  )

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const value = useMemo(
    () => ({
      toasts,
      pushToast,
      dismissToast,
      panelOpen,
      setPanelOpen,
      feed,
    }),
    [dismissToast, feed, panelOpen, pushToast, toasts],
  )

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  )
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext)
  if (!ctx) throw new Error('NotificationsProvider missing')
  return ctx
}
