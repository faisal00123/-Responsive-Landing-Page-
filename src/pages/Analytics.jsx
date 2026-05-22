import { useTheme } from '../context/ThemeContext'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const trendData = [
  { name: 'Mon', views:1200, signups:40 }, { name: 'Tue', views:1800, signups:55 },
  { name: 'Wed', views:2400, signups:70 }, { name: 'Thu', views:2100, signups:62 },
  { name: 'Fri', views:3200, signups:90 }, { name: 'Sat', views:2800, signups:80 },
  { name: 'Sun', views:3600, signups:105},{ name: 'Mon', views:3100, signups:95 },
  { name: 'Tue', views:2900, signups:88 }, { name: 'Wed', views:3800, signups:120 },
  { name: 'Thu', views:3500, signups:110},{ name: 'Fri', views:4100, signups:130 },
]

const metrics = [
  { label: 'Page Views',   value: '45.2K',  change: '+11.2%', up: true,  icon: '📊' },
  { label: 'Session Time', value: '4m 32s', change: '+5.4%',  up: true,  icon: '⏱️' },
  { label: 'Bounce Rate',  value: '32.1%',  change: '-3.2%',  up: false, icon: '📉' },
  { label: 'Conversion',   value: '2.4%',   change: '+0.8%',  up: true,  icon: '🎯' },
]

const trafficSources = [
  { source: 'Organic Search', visits: '12,340', pct: 42, color: '#6366f1' },
  { source: 'Direct',         visits: '6,210',  pct: 21, color: '#8b5cf6' },
  { source: 'Social Media',   visits: '5,890',  pct: 20, color: '#a78bfa' },
  { source: 'Referral',       visits: '3,230',  pct: 11, color: '#818cf8' },
  { source: 'Email',          visits: '1,540',  pct: 6,  color: '#c084fc' },
]

const kpiGradients = [
  'from-indigo-500 via-indigo-400 to-cyan-500',
  'from-violet-500 via-purple-400 to-pink-600',
  'from-amber-400 via-orange-400 to-rose-500',
   'from-emerald-400 via-teal-400 to-sky-500',
  ]

export default function Analytics() {
  const { isDark } = useTheme()
  const axisColor  = isDark ? '#94a3b8' : '#64748b'

  const tooltipBg  = isDark ? '#1e293b' : '#ffffff'
  const tooltipBdr = isDark ? '#334155' : '#e2e8f0'

  return (
    <div className="space-y-6">
      <div className="animate-fade-in-up">
        <h1 className="text-[26px] font-extrabold text-slate-900 dark:text-white tracking-tighter">Analytics</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Track performance and understand user behaviour</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {metrics.map((m, i) => (
          <div key={`kpi-${i}`}
            style={{ animationDelay: `${i * 80}ms`, animation: 'fade-in .45s ease-out both' }}
            className="stat-card bg-card rounded-2xl p-5 cursor-default transition-all duration-200">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${kpiGradients[i]} flex items-center justify-center
                shadow-lg shadow-indigo-500/25 ring-1 ring-white/20`}>
                <span className="text-base">{m.icon}</span>
              </div>
              <span className={`inline-flex items-center gap-1 text-[11px] font-black px-2 py-0.5 rounded-full
                ${m.up
                  ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/22 dark:text-emerald-400'
                  : 'bg-rose-50 text-rose-600 dark:bg-rose-500/22 dark:text-rose-400'
                }`}>
                {m.up ? '↑' : '↓'} {m.change}
              </span>
            </div>
            <p className="text-[28px] font-extrabold text-slate-900 dark:text-white leading-none">{m.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-bold tracking-tight">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Line chart */}
      <div className="bg-card rounded-2xl p-6 animate-[fade-in_.45s_ease-out_.2s_both]">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[15px] font-extrabold text-slate-900 dark:text-white tracking-tight">Page Views &amp; Signups</h2>
          <div className="text-[11px] font-semibold text-slate-400
            bg-slate-100/80 dark:bg-white/[0.04] px-2.5 py-1 rounded-lg backdrop-blur-sm">Last 12 days</div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <defs>
                <linearGradient id="lineVGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#a78bfa" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity={0}     />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} dy={8} />
              <YAxis tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} dx={-8} />
              <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBdr}`,
                borderRadius: '14px', fontSize: '13px', fontWeight: 600,
                boxShadow: '0 12px 32px rgba(0,0,0,.16)' }} />
              <Line type="monotone" dataKey="views"   stroke="#6366f1" strokeWidth={3} dot={false}
                activeDot={{ r: 6, strokeWidth: 0, fill: '#6366f1',
                  filter: 'drop-shadow(0 0 8px rgba(99,102,241,.75))' }} />
              <Line type="monotone" dataKey="signups" stroke="#a78bfa" strokeWidth={3} dot={false}
                activeDot={{ r: 6, strokeWidth: 0, fill: '#a78bfa',
                  filter: 'drop-shadow(0 0 8px rgba(139,92,246,.75))' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-8 mt-3">
          {[
            { label: 'Page Views',  color: '#6366f1' },
            { label: 'New Signups', color: '#a78bfa' },
          ].map((l, i) => (
            <span key={i} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_currentColor] ring-1 ring-white/20"
                style={{ backgroundColor: l.color, color: l.color }} />
              {l.label}
            </span>
          ))}
        </div>
      </div>

      {/* Traffic Sources */}
      <div className="bg-card rounded-2xl p-6 animate-[fade-in_.45s_ease-out_.32s_both]">
        <h2 className="text-[15px] font-extrabold text-slate-900 dark:text-white mb-5 tracking-tight">Traffic Sources</h2>
        <div className="space-y-4">
          {trafficSources.map((t, i) => (
            <div key={i} className="flex items-center gap-3 group hover:translate-x-1 transition-transform duration-150">
              <span className="text-[13px] font-black w-36 shrink-0 text-slate-700 dark:text-slate-300">{t.source}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 w-20 font-semibold">{t.visits} visits</span>
              <div className="flex-1 h-2.5 rounded-full bg-slate-100 dark:bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700
                    group-hover:opacity-90 group-hover:shadow-[0_0_8px_var(--color)]"
                  style={{
                    width: `${t.pct}%`,
                    background: `linear-gradient(90deg, ${t.color}, ${t.color}cc)`,
                    boxShadow: `0 0 8px ${t.color}60`,
                  }}
                />
              </div>
              <span className="text-xs font-black text-slate-700 dark:text-slate-300 w-9 text-right">{t.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
