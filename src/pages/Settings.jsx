import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useToast } from '../context/ToastContext'
import { Save, Bell, Shield, Palette, Globe, User, Lock, Moon, Sun, Loader2, Check, ChevronDown } from 'lucide-react'

const sections = [
  { key: 'profile',      icon: User,        label: 'Profile'    },
  { key: 'security',     icon: Lock,        label: 'Security'   },
  { key: 'appearance',   icon: Palette,     label: 'Appearance' },
  { key: 'notifications',icon: Bell,        label: 'Notifications' },
  { key: 'system',       icon: Globe,       label: 'System'     },
]

export default function Settings() {
  const { isDark } = useTheme()
  const { add }    = useToast()
  const [active, setActive] = useState('profile')
  const [saving, setSaving] = useState(false)

  const [name,   setName]   = useState('Admin User')
  const [email,  setEmail]  = useState('admin@nexus.com')
  const [bio,    setBio]    = useState("I'm the system administrator.")
  const [timezone, setTimezone] = useState('Asia/Karachi')

  const [ntfEmail,   setNtfEmail]   = useState(true)
  const [ntfPush,    setNtfPush]    = useState(false)
  const [ntfWeekly,  setNtfWeekly]  = useState(true)
  const [ntfSec,     setNtfSec]     = useState(true)

  const [twoFA,         setTwoFA]          = useState(true)
  const [sessionMgmt,   setSessionMgmt]    = useState(true)
  const [alertNewDev,   setAlertNewDev]    = useState(true)
  const [rememberLogin, setRememberLogin]  = useState(false)

  const [maintenance, setMaintenance] = useState(false)
  const [telemetry,   setTelemetry]   = useState(true)
  const [lang,        setLang]        = useState('en')

  const activeNavStyle  = isDark
    ? 'bg-indigo-500/20 text-indigo-400 ring-1 ring-indigo-500/30 shadow-[0_0_14px_rgba(99,102,241,.2)]'
    : 'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200'

  const inactiveNavStyle = isDark
    ? 'border-transparent hover:bg-white/[0.04] text-slate-400'
    : 'border-transparent hover:bg-slate-100 text-slate-500'

  const labelCls = `text-[10px] font-black uppercase tracking-[0.1em] ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1.5`
  const fieldCls = (multi) => `w-full ${multi ? '' : ''} px-3.5 py-2.5 rounded-xl text-sm transition-all outline-none border
    ${isDark
      ? 'bg-white/5 border-white/10 text-slate-200 focus:ring-2 focus:ring-indigo-500/30'
      : 'bg-white border-slate-200 text-slate-800 focus:ring-2 focus:ring-indigo-500/30'
     }`

  const saveBtn = (label) => (
    <button onClick={() => {
      setSaving(true)
      setTimeout(() => { setSaving(false); add('success', label) }, 800)
    }}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-primary text-sm font-bold shadow-lg shadow-indigo-500/30
        hover:shadow-indigo-500/50 transition-all">
      {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</> : <><Save className="w-4 h-4" /> Save</>}
    </button>
  )

  const toggle = (checked, setter) => (
    <button
      role="switch" aria-checked={checked}
      onClick={() => setter(!checked)}
      className={`relative w-11 h-6 rounded-full transition-all duration-200 shrink-0
        ${checked
          ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-[0_0_10px_rgba(99,102,241,.4)]'
          : 'bg-slate-300 dark:bg-slate-700'
        }`}
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-lg transition-transform duration-200
        ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  )

  const toggleRow = (checked, setter, label, desc) => (
    <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl
      ${isDark
        ? 'bg-white/[0.025] border border-white/[0.06] hover:bg-white/[0.04]'
        : 'bg-slate-50 border border-slate-100 hover:bg-slate-100'
      } transition-colors">
      <div>
        <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{label}</p>
        <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{desc}</p>
      </div>
      {toggle(checked, setter)}
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="animate-fade-in-up">
        <h1 className="text-[26px] font-extrabold text-slate-900 dark:text-white tracking-tighter">Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage your account and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Left nav */}
        <div className="lg:w-56 shrink-0 space-y-0.5">
          {sections.map(s => (
            <button key={s.key} onClick={() => setActive(s.key)}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-black transition-all border
                ${active===s.key ? activeNavStyle : `border-transparent ${inactiveNavStyle}`}`}>
              <s.icon className="w-4 h-4" />
              {s.label}
              {active===s.key && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,.85)]" />
              )}
            </button>
          ))}
        </div>

        {/* Right content */}
        <div className="flex-1 bg-card rounded-2xl p-6 sm:p-7 space-y-6 min-w-0 animate-fade-in-up"
          style={{ animationDelay: '60ms' }}>

          {/* ── Profile ── */}
          {active==='profile' && (
            <>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-indigo-500" />
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">Profile Information</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Full Name</label>
                  <input value={name} onChange={e => setName(e.target.value)} className={fieldCls()} />
                </div>
                <div>
                  <label className={labelCls}>Email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className={fieldCls()} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Bio</label>
                  <textarea rows={3} value={bio} onChange={e => setBio(e.target.value)} className={fieldCls(true)} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Timezone</label>
                  <div className="relative">
                    <select value={timezone} onChange={e => setTimezone(e.target.value)} className={`${fieldCls()} appearance-none pr-8`}>
                      <option>Asia/Karachi</option>
                      <option>America/New_York</option>
                      <option>Europe/London</option>
                      <option>Asia/Tokyo</option>
                      <option>Australia/Sydney</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>
              {saveBtn('Profile updated successfully')}
            </>
          )}

          {/* ── Appearance ── */}
          {active==='appearance' && (
            <>
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-indigo-500" />
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">Theme</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => !isDark || add('success', 'Switched to Dark Mode')}
                  className={`p-5 rounded-2xl border-2 transition-all text-left group
                    ${isDark
                      ? 'border-indigo-500/50 bg-indigo-500/15 ring-2 ring-indigo-500/30 shadow-[0_0_20px_rgba(99,102,241,.2)]'
                      : 'border-slate-200 hover:border-indigo-400'
                    }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all
                      ${isDark
                        ? 'bg-indigo-500/35 shadow-[0_0_16px_rgba(99,102,241,.4)]'
                        : 'bg-slate-100 group-hover:bg-indigo-50'}`}>
                      <Moon className={`w-5 h-5 ${isDark ? 'text-indigo-300' : 'text-slate-500'}`} />
                    </div>
                    <div>
                      <p className="font-extrabold text-sm text-slate-900 dark:text-white">Dark Mode</p>
                      <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>Easier on the eyes at night</p>
                    </div>
                    {isDark && <Check className="w-4 h-4 text-indigo-400 ml-auto" />}
                  </div>
                </button>

                <button
                  onClick={() => isDark || add('success', 'Switched to Light Mode')}
                  className={`p-5 rounded-2xl border-2 transition-all text-left group
                    ${!isDark
                      ? 'border-indigo-500/50 bg-indigo-500/15 ring-2 ring-indigo-500/30 shadow-[0_0_20px_rgba(99,102,241,.2)]'
                      : 'border-slate-200/50 dark:border-white/[0.06] hover:border-indigo-400'
                    }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all
                      ${!isDark
                        ? 'bg-indigo-500/35 shadow-[0_0_16px_rgba(99,102,241,.4)]'
                        : 'bg-slate-100 dark:bg-white/5'}`}>
                      <Sun className={`w-5 h-5 ${!isDark ? 'text-indigo-300' : 'text-slate-400'}`} />
                    </div>
                    <div>
                      <p className="font-extrabold text-sm text-slate-900 dark:text-white">Light Mode</p>
                      <p className={`text-xs mt-0.5 ${!isDark ? 'text-slate-600' : 'text-slate-400'}`}>Classic bright interface</p>
                    </div>
                    {!isDark && <Check className="w-4 h-4 text-indigo-400 ml-auto" />}
                  </div>
                </button>
              </div>

              {/* Accent colour swatches */}
              <div>
                <label className={labelCls}>Accent Colour</label>
                <div className="flex gap-3">
                  {['bg-indigo-500','bg-purple-500','bg-pink-500','bg-amber-500','bg-emerald-500','bg-cyan-500'].map((c,i) => (
                    <button
                      key={i}
                      onClick={() => add('info','Accent colour saved')}
                      className={`w-9 h-9 rounded-full ${c} ring-2 ring-transparent
                        hover:ring-white/50 hover:scale-110 transition-all shadow-lg`} />
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ── Notifications ── */}
          {active==='notifications' && (
            <>
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-indigo-500" />
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">Notification Preferences</h2>
              </div>
              <div className="space-y-2">
                {[
                  { label:'Email Notifications',   desc:'Receive product updates via email',                            checked:ntfEmail,  set:setNtfEmail },
                  { label:'Push Notifications',    desc:'Receive alerts in your browser',                                checked:ntfPush,   set:setNtfPush  },
                  { label:'Weekly Digest',         desc:'Get a summary of your activity every Monday',                   checked:ntfWeekly, set:setNtfWeekly },
                  { label:'Security Alerts',       desc:'Stay informed about account & login activity',                  checked:ntfSec,    set:setNtfSec    },
                ].map((n,i) => (
                  <div key={i}
                    className={`flex items-center justify-between gap-3 p-3.5 rounded-xl cursor-pointer transition-colors
                      ${isDark ? 'hover:bg-white/[0.025]' : 'hover:bg-slate-50'}`}
                    onClick={() => n.set(!n.checked)}>
                    <div>
                      <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{n.label}</p>
                      <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{n.desc}</p>
                    </div>
                    <div onClick={e => e.stopPropagation()}>{toggle(n.checked, n.set)}</div>
                  </div>
                ))}
              </div>
              {saveBtn('Notification preferences saved')}
            </>
          )}

          {/* ── Security ── */}
          {active==='security' && (
            <>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-500" />
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">Security</h2>
              </div>
              <div className="space-y-2">
                {toggleRow(twoFA,         setTwoFA,          'Two-Factor Authentication',  'Add an extra layer of security' )}
                {toggleRow(sessionMgmt,   setSessionMgmt,    'Session Management',         'View and revoke active sessions'  )}
                {toggleRow(alertNewDev,   setAlertNewDev,    'Alert on New Device',        'Get notified when a new device signs in' )}
                {toggleRow(rememberLogin, setRememberLogin,  'Remember Login',             'Stay signed in for 30 days'        )}
              </div>
              {saveBtn('Security settings saved')}
            </>
          )}

          {/* ── System ── */}
          {active==='system' && (
            <>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-indigo-500" />
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">System</h2>
              </div>
              <div className="space-y-2">
                {toggleRow(maintenance, setMaintenance, 'Maintenance Mode',   'Enable maintenance mode (admins only)' )}
                {toggleRow(telemetry,   setTelemetry,   'Send Usage Telemetry', 'Help us improve with anonymous data'  )}

                {/* Language selector */}
                <div className={`p-3.5 rounded-xl border ${isDark ? 'bg-white/[0.025] border-white/[0.06]' : 'bg-slate-50 border-slate-100'}`}>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">Language</p>
                  <div className="relative mt-2">
                    <select value={lang} onChange={e => setLang(e.target.value)}
                      className={`${fieldCls()} appearance-none pr-8 cursor-pointer`}>
                      <option value="en">English</option>
                      <option value="es">Español</option>
                      <option value="fr">Français</option>
                      <option value="ur">اردو</option>
                      <option value="ar">العربية</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Timezone selector */}
                <div className={`p-3.5 rounded-xl border ${isDark ? 'bg-white/[0.025] border-white/[0.06]' : 'bg-slate-50 border-slate-100'}`}>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">Timezone</p>
                  <div className="relative mt-2">
                    <select value={timezone} onChange={e => setTimezone(e.target.value)}
                      className={`${fieldCls()} appearance-none pr-8 cursor-pointer`}>
                      <option>Asia/Karachi (UTC+5)</option>
                      <option>America/New_York (UTC-5)</option>
                      <option>Europe/London (UTC+0)</option>
                      <option>Asia/Tokyo (UTC+9)</option>
                      <option>Australia/Sydney (UTC+11)</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>
              {saveBtn('System preferences saved')}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
