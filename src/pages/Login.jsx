import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LogIn, Shield, Loader2 } from 'lucide-react'

export default function Login() {
  const { isAuthenticated, login } = useAuth()
  const { add } = useToast()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  // If already logged in, skip login page
  useEffect(() => {
    if (isAuthenticated) navigate('/', { replace: true })
  }, [isAuthenticated, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!username.trim() || !password.trim()) {
      add('warning', 'Please enter both username and password')
      return
    }
    setLoading(true)
    // Simulate network delay
    await new Promise(r => setTimeout(r, 700))
    login(username.trim(), password)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 relative overflow-hidden">
      {/* ── Animated background blobs ── */}
      <div className="absolute top-0 -left-32 w-[520px] h-[520px] bg-indigo-600/25 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-0 -right-32 w-[480px] h-[480px] bg-violet-600/20 rounded-full blur-[110px] animate-pulse-slow animation-delay-1200" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] animate-pulse-slow animation-delay-800" />

      {/* ── Grid overlay ── */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* ── Card ── */}
      <div className="relative z-10 w-full max-w-sm mx-4 rounded-3xl
        bg-white/8 dark:bg-slate-900/60 backdrop-blur-2xl
        border border-white/10 dark:border-white/[0.07]
        shadow-2xl shadow-indigo-950/60
        p-8 animate-[scaleIn_.3s_ease-out]">

        {/* Brand */}
        <div className="flex flex-col items-center mb-7">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600
            flex items-center justify-center shadow-[0_0_28px_rgba(99,102,241,0.55)] ring-1 ring-white/20">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <h1 className="mt-3 text-xl font-extrabold text-white tracking-tight">NexusAdmin</h1>
          <p className="mt-1 text-xs text-slate-400">Sign in to your dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Username</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full px-4 py-2.5 rounded-xl text-sm text-white
                bg-white/5 border border-white/10
                placeholder:text-slate-500
                outline-none transition-all
                focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/25"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-2.5 pr-10 rounded-xl text-sm text-white
                  bg-white/5 border border-white/10
                  placeholder:text-slate-500
                  outline-none transition-all
                  focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/25"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-1 px-4 py-2.5 rounded-xl btn-primary flex items-center justify-center gap-2 text-sm font-semibold shadow-lg shadow-indigo-500/30 disabled:opacity-60"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Signing in…</>
            ) : (
              <><LogIn className="w-4 h-4" /> Sign In</>
            )}
          </button>
        </form>

        <p className="mt-5 text-center text-[11px] text-slate-500">
          Demo login — enter any username / password
        </p>
      </div>
    </div>
  )
}
