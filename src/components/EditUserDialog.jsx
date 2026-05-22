import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useToast } from '../context/ToastContext'
import { X, Save, Loader2 } from 'lucide-react'

export default function EditUserDialog({ user: propUser, open, onClose, onSave }) {
  const { isDark } = useTheme()
  const { add } = useToast()

  // Use a key based on user.id so React re-creates state whenever a different user is opened
  const key = propUser ? `edit-${propUser.id}` : 'edit-none'

  const [name,  setName]  = useState(propUser?.name  ?? '')
  const [email, setEmail] = useState(propUser?.email ?? '')
  const [role,  setRole]  = useState(propUser?.role  ?? 'User')
  const [saving, setSaving] = useState(false)

  const handleSave = () => {
    if (!propUser) return
    setSaving(true)
    setTimeout(() => {
      onSave(propUser.id, { name, email, role })
      setSaving(false)
      onClose()
      add('success', `User "${name}" updated successfully`)
    }, 600)
  }

  const fg = (multiple = false) => `w-full ${multiple ? '' : ''} px-3.5 py-2.5 rounded-xl text-sm transition-all outline-none
    ${isDark ? 'bg-white/5 border border-white/10 text-slate-200 placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500/30' :
                'bg-slate-50 border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500/30'}`

  if (!open || !propUser) return null

  return (
    <div key={key} className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-white/[0.08]
        shadow-2xl w-full max-w-md overflow-hidden animate-[scaleIn_0.2s_ease-out]">

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-0">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Edit User</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Update user details below</p>
          </div>
          <button onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
            <X className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Full Name</label>
            <input value={name} onChange={e => setName(e.target.value)} className={fg()} />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className={fg()} />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Role</label>
            <select value={role} onChange={e => setRole(e.target.value)} className={fg()}>
              <option>Admin</option>
              <option>Editor</option>
              <option>User</option>
            </select>
          </div>
          {propUser && (
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${propUser.status==='Active'?'bg-emerald-500':'bg-slate-400'}`} />
              <span className="text-xs text-slate-600 dark:text-slate-400 capitalize">{propUser.status}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-slate-100 dark:border-white/[0.06]">
          <button onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl btn-primary text-sm font-semibold shadow-lg shadow-indigo-500/25 disabled:opacity-50">
            {saving ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving…</> : <><Save className="w-3.5 h-3.5" /> Save Changes</>}
          </button>
        </div>
      </div>
      <style>{`
        @keyframes fadeIn  { from { opacity:0 } to { opacity:1 } }
        @keyframes scaleIn { from { opacity:0; transform:scale(.95) } to { opacity:1; transform:scale(1) } }
      `}</style>
    </div>
  )
}
