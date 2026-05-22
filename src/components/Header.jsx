import { useTheme } from '../context/ThemeContext'
import { Sun, Moon, Menu, Search, Bell } from 'lucide-react'

export default function Header({ onMenuClick }) {
  const { isDark, toggle } = useTheme()

  return (
    <header
      className="flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b sticky top-0 z-30 h-[var(--header-height)]
        bg-white/60 dark:bg-slate-900/50 backdrop-blur-2xl backdrop-saturate-1.8
        border-slate-200/60 dark:border-white/[0.06]
        shadow-[0_1px_0_rgba(226,232,240,.7)] dark:shadow-[0_1px_0_rgba(255,255,255,.04)]"
      style={{ '--header-height': '64px' }}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
        >
          <Menu className="w-5 h-5 text-slate-600 dark:text-slate-300" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600
            flex items-center justify-center shadow-md shadow-indigo-500/30 ring-1 ring-white/20">
            <span className="text-white text-[10px] font-bold">N</span>
          </div>
          <span className="text-[15px] font-extrabold text-slate-900 dark:text-white tracking-tight hidden sm:inline">
            NexusAdmin
          </span>
        </div>
        <span className="text-sm text-slate-500 dark:text-slate-400 hidden sm:inline ml-2">/</span>
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 hidden sm:inline">Dashboard</span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-1.5">
        {/* Search - visible on md+ */}
        <div className="relative hidden md:flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search anything…"
            className={`
              pl-9 pr-4 py-2 rounded-xl text-sm w-52 transition-all duration-200
              outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40
              ${isDark
                ? 'bg-white/5 border border-white/8 text-slate-200 placeholder:text-slate-500'
                : 'bg-slate-100/70 border border-slate-200/50 text-slate-800 placeholder:text-slate-400'
              }
            `}
          />
        </div>

        <button className="relative p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-all group">
          <Bell className="w-[17px] h-[17px] text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200" />
          <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-gradient-to-br from-rose-500 to-pink-600
            text-white text-[9px] font-black flex items-center justify-center ring-2 ring-white dark:ring-slate-900
            shadow-[0_0_10px_rgba(244,63,94,.5)]">3</span>
        </button>

        <div className="w-px h-7 bg-slate-200/70 dark:bg-white/10 mx-1" />

        {/* Theme toggle */}
        <button
          onClick={toggle}
          className="p-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/8
            hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          <span className="relative block w-[18px] h-[18px]">
            <Sun className={`
              absolute inset-0 w-[18px] h-[18px] text-amber-400
              transition-all duration-500
              ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}
            `} />
            <Moon className={`
              absolute inset-0 w-[18px] h-[18px] text-indigo-400
              transition-all duration-500
              ${isDark ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}
            `} />
          </span>
        </button>

        {/* Avatar */}
        <div className="ml-1 flex items-center gap-2 px-2 py-1.5 rounded-xl cursor-pointer
          hover:bg-slate-100 dark:hover:bg-white/10 transition-all group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-600
            flex items-center justify-center text-xs font-black text-white
            shadow-md shadow-indigo-500/30 ring-2 ring-indigo-400/20 group-hover:ring-indigo-400/40 group-hover:shadow-indigo-500/50 transition-all">
            A
          </div>
        </div>
      </div>
    </header>
  )
}
