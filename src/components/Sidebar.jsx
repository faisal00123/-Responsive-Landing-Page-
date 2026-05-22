import { NavLink, useLocation } from 'react-router-dom'
import { useSidebar } from '../context/SidebarContext'
import { useAuth }          from '../context/AuthContext'
import {
  LayoutDashboard, Users, BarChart3, Settings, FileText, Bell,
  LogOut, X, ChevronLeft, ChevronRight, Shield
} from 'lucide-react'

const navItems = [
  { to: '/',          icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/users',     icon: Users,          label: 'Users' },
  { to: '/analytics', icon: BarChart3,       label: 'Analytics' },
  { to: '/reports',   icon: FileText,        label: 'Reports' },
  { to: '/settings',  icon: Settings,        label: 'Settings' },
]

const glowRing = 'shadow-[0_0_20px_rgba(99,102,241,0.45)] ring-1 ring-indigo-400/30'

export default function Sidebar() {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar()
  const { logout } = useAuth()
  const location             = useLocation()

  const handleLogout = () => {
    setMobileOpen(false)
    logout()
  }

  const linkCls = (active) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 cursor-pointer select-none
    ${active
      ? `bg-indigo-600 text-white ${glowRing}`
      : 'text-slate-300/65 hover:bg-white/10 hover:text-slate-50 hover:shadow-[0_0_12px_rgba(79,70,229,0.18)]'
    }`

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-md z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Mobile sidebar ── */}
      <div
        className={`
          fixed top-0 left-0 z-50 h-full w-[264px] lg:hidden
          bg-gradient-to-b from-slate-950 via-indigo-950/80 to-slate-950
          shadow-2xl shadow-indigo-950/50
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          transition-transform duration-300
        `}
      >
        <div className="flex flex-col h-full">
          {/* Mobile header */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600
                flex items-center justify-center shadow-[0_0_22px_rgba(99,102,241,0.55)]">
                <Shield className="w-[18px] h-[18px] text-white" />
              </div>
              <span className="text-base font-bold text-white tracking-tight">NexusAdmin</span>
            </div>
            <button onClick={() => setMobileOpen(false)} className="text-white/60 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
            {navItems.map((item) => {
              const active = location.pathname === item.to
              return (
                <NavLink key={item.to} to={item.to} onClick={() => setMobileOpen(false)}
                  className={linkCls(active)}>
                  <item.icon className="w-[18px] h-[18px] shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          {/* Notifications + Logout */}
          <div className="px-3 pb-4 space-y-0.5 shrink-0">
            <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-300/65
              hover:bg-white/10 hover:text-slate-50 transition-all text-[13px] font-medium">
              <Bell className="w-[18px] h-[18px]" />
              <span>Notifications</span>
            </button>
            <button onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-rose-300/80
              hover:bg-rose-500/15 hover:text-rose-200 transition-all text-[13px] font-medium">
              <LogOut className="w-[18px] h-[18px]" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Desktop sidebar ── */}
      <aside
        className={`
          hidden lg:flex fixed top-0 left-0 z-40 h-full flex-col
          bg-gradient-to-b from-slate-950 via-indigo-950/75 to-slate-950
          shadow-2xl shadow-indigo-950/50
          border-r border-white/[0.05]
          transition-all duration-300
          ${collapsed ? 'w-[76px]' : 'w-[264px]'}
        `}
      >
        <div className="relative flex flex-col h-full">
          {/* Brand */}
          <div className="h-16 flex items-center gap-2.5 px-4 border-b border-white/10 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600
              flex items-center justify-center shadow-[0_0_22px_rgba(99,102,241,0.55)] shrink-0">
              <Shield className="w-[18px] h-[18px] text-white" />
            </div>
            {!collapsed && (
              <span className="text-base font-bold text-white tracking-tight">NexusAdmin</span>
            )}
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
            {navItems.map((item) => {
              const active = location.pathname === item.to
              return (
                <NavLink key={item.to} to={item.to}
                  className={linkCls(active)}>
                  <item.icon className="w-[18px] h-[18px] shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              )
            })}
          </nav>

          {/* Notifications + Logout */}
          <div className="px-3 pb-4 space-y-0.5 shrink-0">
            <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-300/65
              hover:bg-white/10 hover:text-slate-50 transition-all text-[13px] font-medium">
              <Bell className="w-[18px] h-[18px]" />
              {!collapsed && <span>Notifications</span>}
            </button>
            <button onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-rose-300/80
              hover:bg-rose-500/15 hover:text-rose-200 transition-all text-[13px] font-medium">
              <LogOut className="w-[18px] h-[18px]" />
              {!collapsed && <span>Logout</span>}
            </button>
          </div>

          {/* Collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="absolute top-1/2 -right-3 w-6 h-6 items-center justify-center rounded-full
              bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_16px_rgba(79,70,229,0.6)] transition-all hidden xl:flex"
          >
            {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>
        </div>
      </aside>
    </>
  )
}
