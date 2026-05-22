import { useTheme } from '../context/ThemeContext'
import { useToast } from '../context/ToastContext'
import { Download, FileText, Clock, AlertCircle, CheckCircle2, Sparkles } from 'lucide-react'

const reports = [
  { title: 'Monthly Sales Report',   date: '2026-01-15', type: 'Sales',     size: '1.2 MB', status: 'Downloaded', accent: 'from-emerald-400 to-teal-500' },
  { title: 'User Activity Summary',  date: '2026-01-14', type: 'Users',     size: '840 KB', status: 'Downloaded', accent: 'from-emerald-400 to-teal-500' },
  { title: 'Revenue Breakdown Q4',   date: '2026-01-12', type: 'Finance',   size: '2.1 MB', status: 'Pending',    accent: 'from-amber-400 to-orange-500' },
  { title: 'Churn Analysis',         date: '2026-01-10', type: 'Users',     size: '520 KB', status: 'Downloaded', accent: 'from-emerald-400 to-teal-500' },
  { title: 'Marketing ROI Report',   date: '2026-01-08', type: 'Marketing', size: '1.8 MB', status: 'Failed',     accent: 'from-rose-500 to-pink-600' },
  { title: 'Support Ticket Summary', date: '2026-01-05', type: 'Support',   size: '680 KB', status: 'Downloaded', accent: 'from-emerald-400 to-teal-500' },
]

const STATUS_ICONS = { Downloaded: CheckCircle2, Pending: Clock,  Failed: AlertCircle }
const STATUS_PILL = {
  Downloaded: { bg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/22 dark:text-emerald-400', shadow: 'shadow-[0_0_10px_rgba(16,185,129,.35)]' },
  Pending:    { bg: 'bg-amber-50  text-amber-600  dark:bg-amber-500/22 dark:text-amber-400',  shadow: 'shadow-[0_0_10px_rgba(251,191,36,.35)]' },
  Failed:     { bg: 'bg-rose-50   text-rose-600   dark:bg-rose-500/22 dark:text-rose-400',   shadow: 'shadow-[0_0_10px_rgba(244,63,94,.35)]'  },
}
const TYPE_GRADIENT = {
  Sales:     'from-indigo-500 to-violet-600',
  Users:     'from-emerald-400 to-teal-500',
  Finance:   'from-amber-400 to-orange-500',
  Marketing: 'from-pink-500 to-rose-600',
  Support:   'from-sky-400 to-cyan-500',
}

export default function Reports() {
  const { isDark } = useTheme()
  const { add }    = useToast()

  return (
    <div className="space-y-6">
      <div className="animate-fade-in-up">
        <h1 className="text-[26px] font-extrabold text-slate-900 dark:text-white tracking-tighter">Reports</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">View and download generated reports</p>
      </div>

      <div className="bg-card rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full">
          <thead>
            <tr className={`${isDark ? 'bg-white/[0.02]' : 'bg-slate-50/95'} border-b border-slate-100 dark:border-white/[0.05]`}>
              {['Report','Type','Date','Size','Status','Action'].map(h => (
                <th key={h} className="px-5 py-3.5 text-left text-[10px] font-black uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={`divide-y ${isDark ? 'divide-white/[0.04]' : 'divide-slate-100'}`}>
            {reports.map((r, i) => {
              const st = STATUS_PILL[r.status] || STATUS_PILL.Pending
              const Si = STATUS_ICONS[r.status] || CheckCircle2
              return (
                <tr key={i}
                  style={{ animationDelay: `${i * 38}ms`, animation: 'fade-in .3s ease-out both' }}
                  className="transition-colors hover:bg-indigo-50/40 dark:hover:bg-white/[0.03]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${TYPE_GRADIENT[r.type]||'from-indigo-500 to-violet-600'}
                        flex items-center justify-center shadow-md`}>
                        <FileText className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <span className="font-extrabold text-slate-900 dark:text-white">{r.title}</span>
                        <span className="hidden xl:inline ml-2">
                          <Sparkles className="w-3 h-3 text-amber-400 inline -mt-0.5" />
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md
                      bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">{r.type}</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-400 font-medium">{r.date}</td>
                  <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-400 font-mono text-xs">{r.size}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase ${st.bg} ${st.shadow}`}>
                      <Si className="w-3 h-3" />{r.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button onClick={() => add('info', `Downloading "${r.title}" — ${r.size}`)}
                      className="inline-flex items-center gap-1.5 text-[11px] px-4 py-2 rounded-xl btn-primary font-bold shadow-lg shadow-indigo-500/25
                        hover:shadow-indigo-500/40 transition-all">
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
