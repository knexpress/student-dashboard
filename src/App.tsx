import { Navigate, Route, Routes } from 'react-router-dom'
import { AcademicTrackingPage } from './pages/academic/AcademicTrackingPage'
import { AnalyticsPage } from './pages/analytics/AnalyticsPage'
import { LoginPage } from './pages/auth/LoginPage'
import { DashboardPage } from './pages/dashboard/DashboardPage'
import { InterventionPage } from './pages/interventions/InterventionPage'
import { ReportsPage } from './pages/reports/ReportsPage'
import { RolesPage } from './pages/roles/RolesPage'
import { SettingsPage } from './pages/settings/SettingsPage'
import { ClassificationPage } from './pages/classification/ClassificationPage'
import { StudentListPage } from './pages/students/StudentListPage'
import { StudentProfilePage } from './pages/students/StudentProfilePage'
import { ProtectedOutlet } from './routes/ProtectedOutlet'
import { AuthProvider } from './context/AuthContext'
import { NotificationsProvider } from './context/NotificationsContext'
import { StudentsProvider } from './context/StudentsContext'
import { ThemeProvider } from './context/ThemeContext'

export default function App() {
  return (
    <ThemeProvider>
    <AuthProvider>
      <NotificationsProvider>
        <StudentsProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedOutlet />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/students" element={<StudentListPage />} />
            <Route path="/students/:id" element={<StudentProfilePage />} />
            <Route path="/academic" element={<AcademicTrackingPage />} />
            <Route path="/classification" element={<ClassificationPage />} />
            <Route path="/interventions" element={<InterventionPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/roles" element={<RolesPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
        </StudentsProvider>
      </NotificationsProvider>
    </AuthProvider>
    </ThemeProvider>
  )
}
