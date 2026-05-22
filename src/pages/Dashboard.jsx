import { useTheme } from '../context/ThemeContext'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  Area, AreaChart, PieChart, Pie, Cell
} from 'recharts'

const revenueData = [
  { name: 'Jan', value: 4200 }, { name: 'Feb', value: 3800 }, { name: 'Mar', value: 5100 },
  { name: 'Apr', value: 4600 }, { name: 'May', value: 6200 }, { name: 'Jun', value: 5800 },
  { name: 'Jul', value: 7100 }, { name: 'Aug', value: 6500 }, { name: 'Sep', value: 7800 },
  { name: 'Oct', value: 7200 }, { name: 'Nov', value: 8400 }, { name: 'Dec', value: 9100 },
]
const growthData = [
  { name: 'Mon', users: 40, sessions: 24 }, { name: 'Tue', users: 30, sessions: 13 },
  { name: 'Wed', users: 20, sessions: 98 }, { name: 'Thu', users: 27, sessions: 39 },
  { name: 'Fri', users: 18, sessions: 48 }, { name: 'Sat', users: 23, sessions: 38 },
  { name: 'Sun', users: 34, sessions: 43 },
]
const pieData = [
  { name: 'Desktop', value: 55, color: '#6366f1' },
  { name: 'Mobile',  value: 30, color: '#8b5cf6' },
  { name: 'Tablet',  value: 15, color: '#a78bfa' },
]
const PIE_COLORS = ['#6366f1', '#8b5cf6', '#a78bfa']

const stats = [
  {
    label: 'Total Revenue',  value: '$68,450', change: '+12.5%',  up: true,
    gradient: 'bg-gradient-to-br from-indigo-500 via-indigo-400 to-violet-600',
    glow:     'shadow-[0_0_28px_rgba(99,102,241,0.45)]',
    ring:     'ring-2 ring-indigo-400/40',
    icon: '💰',
  },
  {
    label: 'Total Users',    value: '2,450',   change: '+8.1%',   up: true,
    gradient: 'bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-600',
    glow:     'shadow-[0_0_28px_rgba(139,92,246,0.45)]',
    ring:     'ring-2 ring-violet-400/40',
    icon: '👥',
  },
  {
    label: 'Bounce Rate',    value: '42.3%',   change: '-2.4%',   up: false,
    gradient: 'bg-gradient-to-br from-amber-400 via-orange-400 to-rose-500',
    glow:     'shadow-[0_0_28px_rgba(251,191,36,0.4)]',
    ring:     'ring-2 ring-amber-400/40',
    icon: '📉',
  },
  {
    label: 'Active Now',     value: '573',     change: '+18.2%',  up: true,
    gradient: 'bg-gradient-to-br from-emerald-400 via-cyan-400 to-sky-500',
    glow:     'shadow-[0_0_28px_rgba(52,211,153,0.4)]',
    ring:     'ring-2 ring-emerald-400/40',
    icon: '⚡',
  },
]

export default function Dashboard() {
  const { isDark } = useTheme()
  const axisColor  = isDark ? '#94a3b8' : '#64748b'
  const tooltipBg  = isDark ? '#1e293b' : '#ffffff'
  const tooltipBdr = isDark ? '#334155' : '#e2e8f0'

  return (
    <div className="space-y-7">
      <div className="animate-fade-in-up">
        <h1 className="text-[26px] font-extrabold text-slate-900 dark:text-white tracking-tighter">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Welcome back — here&apos;s your overview</p>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <div
            key={`stat-${i}`}
            className="stat-card bg-card rounded-2xl p-6 cursor-default transition-all duration-200"
            style={{ animationDelay: `${i * 80}ms`, animation: 'fade-in .45s ease-out both' }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${s.gradient} flex items-center justify-center text-lg
                shadow-lg ${s.glow} ring-1 ring-white/25`}>
                {s.icon}
              </div>
              <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full
                ${s.up
                  ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400'
                  : 'bg-rose-50 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400'
                }`}>
                {s.up ? '↑' : '↓'} {s.change}
              </span>
            </div>
            <p className="text-[30px] font-extrabold text-slate-900 dark:text-white leading-none">{s.value}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1.5 font-medium tracking-tight">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── Revenue + Traffic ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* Bar chart */}
        <div className="xl:col-span-2 bg-card rounded-2xl p-6
          animate-[fade-in_.45s_ease-out_.2s_both]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[15px] font-extrabold text-slate-900 dark:text-white tracking-tight">Revenue Overview</h2>
            <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400
              bg-slate-100/80 dark:bg-white/[0.04] px-2.5 py-1 rounded-lg backdrop-blur-sm">
              Last 12 months
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} barCategoryGap="22%">
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="#6366f1" stopOpacity={1}   />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.78} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} dy={10} />
                <YAxis tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} dx={-8} />
                <Tooltip
                  contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBdr}`,
                    borderRadius: '14px', fontSize: '13px', fontWeight: 500,
                    boxShadow: '0 12px 32px rgba(0,0,0,.16)' }}
                  cursor={{ fill: isDark ? 'rgba(99,102,241,.15)' : 'rgba(99,102,241,.07)' }}
                />
                <Bar dataKey="value" fill="url(#barGrad)" radius={[8,8,0,0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie chart */}
        <div className="bg-card rounded-2xl p-6 animate-[fade-in_.45s_ease-out_.3s_both]">
          <h2 className="text-[15px] font-extrabold text-slate-900 dark:text-white mb-1 tracking-tight">Traffic Sources</h2>
          <div className="h-44 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={52} outerRadius={78}
                  dataKey="value" paddingAngle={4}>
                  {pieData.map((_, idx) => <Cell key={idx} fill={PIE_COLORS[idx]} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBdr}`,
                  borderRadius: '14px', fontSize: '13px', fontWeight: 500 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-x-6 mt-3">
            {pieData.map((item, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_currentColor] ring-1 ring-white/20"
                  style={{ backgroundColor: item.color, color: item.color }} />
                {item.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Growth Area Chart ── */}
      <div className="bg-card rounded-2xl p-6 animate-[fade-in_.45s_ease-out_.4s_both]">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[15px] font-extrabold text-slate-900 dark:text-white tracking-tight">Weekly Growth</h2>
          <div className="flex items-center gap-5">
            {[
              { label: 'Users',    color: '#6366f1', dot: 'shadow-[0_0_8px_rgba(99,102,241,1)]' },
              { label: 'Sessions', color: '#a78bfa', dot: 'shadow-[0_0_8px_rgba(167,139,250,1)]' },
            ].map((l, i) => (
              <span key={i} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 font-medium">
                <span className={`w-2.5 h-2.5 rounded-full ring-1 ring-white/20 ${l.dot}`} style={{ backgroundColor: l.color, color: l.color }} />
                {l.label}
              </span>
            ))}
          </div>
        </div>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={growthData}>
              <defs>
                <linearGradient id="gUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#6366f1" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0}     />
                </linearGradient>
                <linearGradient id="gSessions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#a78bfa" stopOpacity={0.42} />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity={0}     />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} dy={8} />
              <YAxis tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} dx={-8} />
              <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBdr}`,
                borderRadius: '14px', fontSize: '13px', fontWeight: 500 }} />
              <Area type="monotone" dataKey="users"    stroke="#6366f1" strokeWidth={2.5} fill="url(#gUsers)"    />
              <Area type="monotone" dataKey="sessions" stroke="#a78bfa" strokeWidth={2.5} fill="url(#gSessions)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
