import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Analytics from './pages/Analytics'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Login from './pages/Login'
import { useSidebar } from './context/SidebarContext'
import { useAuth } from './context/AuthContext'

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

function Layout() {
  const { collapsed, setMobileOpen } = useSidebar()

  return (
    <div
      className="app-shell flex min-h-screen bg-slate-50 dark:bg-slate-950 font-[Inter] transition-colors duration-300"
      data-collapsed={collapsed}
    >
      <Sidebar />
      <div className="flex flex-col flex-1 min-h-screen">
        <Header onMenuClick={() => setMobileOpen(true)} />
        <main
          style={{ paddingTop: 'var(--header-height)', '--header-height': '64px' }}
          className="flex-1 px-4 sm:px-6 lg:px-8 py-5 overflow-x-hidden
            bg-slate-50/80 dark:bg-slate-950/80"
        >
          <Routes>
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return <Layout />
}
