import { useState, useMemo } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useToast } from '../context/ToastContext'
import { ChevronLeft, ChevronRight, Search, Edit, Trash2, CheckSquare, Square, Users as UsersIcon, X } from 'lucide-react'
import ConfirmDialog   from '../components/ConfirmDialog'
import EditUserDialog from '../components/EditUserDialog'

const MOCK_USERS = Array.from({ length: 55 }, (_, i) => ({
  id:    i + 1,
  name:  ['Alice Johnson','Bob Smith','Carol White','David Lee','Eva Marquez','Frank Wu','Grace Kim','Hassan Ali'][i % 8],
  email: `${['alice','bob','carol','david','eva','frank','grace','hassan'][i%8]}${i+1}@example.com`,
  role:  i % 4 === 0 ? 'Admin' : i % 3 === 0 ? 'Editor' : 'User',
  status: i % 7 === 0 ? 'Inactive' : 'Active',
  joined: `2026-${String((i%12)+1).padStart(2,'0')}-${String((i%28)+1).padStart(2,'0')}`,
}))

const ROLES    = ['All','Admin','Editor','User']
const STATUSES = ['All','Active','Inactive']

export default function Users() {
  const { isDark } = useTheme()
  const { add }    = useToast()
  const [users, setUsers]                 = useState(MOCK_USERS)
  const [page, setPage]                   = useState(1)
  const [allSearch, setAllSearch]         = useState('')
  const [roleFilter, setRole]             = useState('All')
  const [statusFilter, setStat]           = useState('All')
  const [selected, setSelected]           = useState(new Set())
  const [editUser, setEditUser]           = useState(null)
  const [editOpen, setEditOpen]           = useState(false)
  const [deleteUser, setDeleteUser]       = useState(null)
  const [deleteOpen, setDeleteOpen]       = useState(false)
  const perPage   = 10

  const filtered = useMemo(() => {
    return users.filter(u => {
      const m = u.name.toLowerCase().includes(allSearch.toLowerCase())
              || u.email.toLowerCase().includes(allSearch.toLowerCase())
      return m && (roleFilter==='All' || u.role===roleFilter) && (statusFilter==='All' || u.status===statusFilter)
    })
  }, [users, allSearch, roleFilter, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const safePage   = Math.min(page, totalPages)
  const paged      = filtered.slice((safePage-1)*perPage, safePage*perPage)

  const allChecked  = paged.length > 0 && paged.every(u => selected.has(u.id))
  const toggleAll   = () => {
    const s = new Set(selected)
    paged.forEach(u => allChecked ? s.delete(u.id) : s.add(u.id))
    setSelected(s)
  }
  const checkedCount = selected.size

  const badge = (active) => `px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer select-none whitespace-nowrap
    ${active
      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/40 scale-105'
      : isDark
        ? 'bg-white/[0.04] text-slate-400 border border-white/[0.06] hover:bg-white/[0.08] hover:text-slate-200'
        : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200 hover:text-slate-800'
    }`

  const doDelete = () => {
    if (!deleteUser) return
    setTimeout(() => {
      setUsers(prev => prev.filter(u => u.id !== deleteUser.id))
      setDeleteUser(null); setDeleteOpen(false)
      const newTotal = Math.max(1, Math.ceil((users.length-1)/perPage))
      if (safePage > newTotal) setPage(newTotal)
      add('success', `User "${deleteUser.name}" has been removed`)
    }, 600)
  }

  const doSave = (id, data) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...data } : u))
  }

  const openEdit    = (u)  => { setEditUser(u); setEditOpen(true) }
  const openDelete  = (u)  => { setDeleteUser(u); setDeleteOpen(true) }

  return (
    <div className="space-y-5">
      <div className="animate-fade-in-up">
        <h1 className="text-[26px] font-extrabold text-slate-900 dark:text-white tracking-tighter">Users</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Manage and monitor all registered users</p>
      </div>

      {/* ── Toolbar ── */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            value={allSearch}
            onChange={e => setAllSearch(e.target.value)}
            placeholder="Search by name or email…"
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm placeholder:text-slate-400 outline-none transition-all duration-200
              focus:ring-[3px] focus:ring-indigo-500/35
              ${isDark
                ? 'bg-white/5 border border-white/10 text-slate-200 focus:border-indigo-500/50'
                : 'bg-white border border-slate-200 text-slate-800 focus:border-indigo-400 focus:shadow-[0_0_0_4px_rgba(99,102,241,0.1)]'
              }`}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ROLES.map(r  => <button key={r}  onClick={() => { setRole(r);  setPage(1) }} className={badge(roleFilter===r)}>{r}</button>)}
          {STATUSES.map(s => <button key={s} onClick={() => { setStat(s);  setPage(1) }} className={badge(statusFilter===s)}>{s}</button>)}
        </div>
      </div>

      {/* ── Bulk action bar ── */}
      {checkedCount > 0 && (
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl
          bg-gradient-to-r from-indigo-500/12 to-purple-500/12 border border-indigo-400/25 dark:border-indigo-400/30
          animate-[fade-in_.2s_ease-out] backdrop-blur-sm">
          <UsersIcon className="w-4 h-4 text-indigo-500" />
          <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
            {checkedCount} user{checkedCount !== 1 && 's'} selected
          </span>
          <button onClick={() => {
            setUsers(u => u.filter(x => !selected.has(x.id)))
            setSelected(new Set())
            add('success', `${checkedCount} user(s) deleted`)
          }}
            className="ml-auto px-3 py-1.5 rounded-lg text-xs font-black
              bg-rose-500 text-white hover:bg-rose-600 transition-all shadow-md shadow-rose-500/25 hover:shadow-rose-500/40">
            Delete Selected
          </button>
          <button onClick={() => setSelected(new Set())}
            className="p-1.5 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-500/25 text-indigo-500 transition-colors">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ── Table ── */}
      <div className="bg-card rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className={`${isDark ? 'bg-white/[0.02]' : 'bg-slate-50/95'} border-b border-slate-100 dark:border-white/[0.05]`}>
                <th className="w-12 px-4 py-3.5">
                  <button onClick={toggleAll}
                    className="p-0.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                    {allChecked
                      ? <CheckSquare className="w-4 h-4 text-indigo-500" />
                      : <Square className="w-4 h-4 text-slate-400" />}
                  </button>
                </th>
                {['ID','Name','Email','Role','Status','Joined','Actions'].map(h => (
                  <th key={h} className="px-5 py-3.5 text-left text-[10px] font-black uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={`divide-y ${isDark ? 'divide-white/[0.04]' : 'divide-slate-100'}`}>
              {paged.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <div className="text-6xl mb-4">🔍</div>
                    <p className="text-base font-extrabold text-slate-800 dark:text-slate-200">No users found</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Try adjusting your search or filters</p>
                  </td>
                </tr>
              ) : (
                paged.map((u, i) => (
                  <tr key={u.id}
                    style={{ animationDelay: `${i * 28}ms`, animation: 'fade-in .3s ease-out both' }}
                    className={`transition-colors duration-100
                      hover:bg-indigo-50/50 dark:hover:bg-indigo-500/[0.03]
                      ${selected.has(u.id) ? 'bg-indigo-50/60 dark:bg-indigo-500/[0.05]' : ''}`}
                  >
                    <td className="px-4 py-3.5">
                      <button onClick={() => {
                        const s = new Set(selected)
                        s.has(u.id) ? s.delete(u.id) : s.add(u.id)
                        setSelected(s)
                      }}
                        className="p-0.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                        {selected.has(u.id)
                          ? <CheckSquare className="w-4 h-4 text-indigo-500" />
                          : <Square className="w-4 h-4 text-slate-300 dark:text-slate-600" />}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs font-extrabold text-slate-400 dark:text-slate-500">
                      #{String(u.id).padStart(3,'0')}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600
                          flex items-center justify-center text-[10px] font-black text-white
                          ring-2 ring-indigo-400/35 shadow-[0_0_12px_rgba(99,102,241,.35)]">
                          {u.name.charAt(0)}
                        </div>
                        <span className="font-extrabold text-slate-900 dark:text-white">{u.name}</span>
                      </div>
                    </td>
                    <td className={`px-5 py-3.5 text-[13px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{u.email}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-black capitalize
                        ${u.role==='Admin'  ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 shadow-[0_0_8px_rgba(99,102,241,.2)]' :
                         u.role==='Editor' ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400   shadow-[0_0_8px_rgba(251,191,36,.2)]' :
                                             'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-400'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold
                        ${u.status==='Active'
                          ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400'
                          : 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-400'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${u.status==='Active' ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,.8)]' : 'bg-slate-400'}`} />
                        {u.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 dark:text-slate-400 text-xs">{u.joined}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-0.5">
                        <button onClick={() => openEdit(u)}
                          className="p-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-500/20
                            text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all hover:shadow-[0_0_10px_rgba(99,102,241,.2)]"
                          title="Edit user">
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => openDelete(u)}
                          className="p-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/20
                            text-slate-400 hover:text-rose-500 transition-all hover:shadow-[0_0_10px_rgba(244,63,94,.2)]"
                          title="Delete user">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ── Pagination ── */}
        {paged.length > 0 && (
          <div className={`flex items-center justify-between px-6 py-4 border-t
            ${isDark ? 'bg-white/[0.015] border-white/[0.06]' : 'bg-slate-50/80 border-slate-100'}`}>
            <p className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              <span className="font-extrabold text-slate-900 dark:text-white">{(safePage-1)*perPage+1}</span>
              {' — '}
              <span className="font-extrabold text-slate-900 dark:text-white">{Math.min(safePage*perPage, filtered.length)}</span>
              {' of '}
              <span className="font-extrabold text-slate-900 dark:text-white">{filtered.length}</span>
            </p>
            <div className="flex items-center gap-1">
              <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={safePage===1}
                className="p-2 rounded-lg disabled:opacity-25 hover:bg-slate-100 dark:hover:bg-white/10 transition-all group">
                <ChevronLeft className="w-4 h-4 text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-200" />
              </button>
              {Array.from({ length: Math.min(totalPages,5) }, (_, i) => {
                let pNum
                if      (totalPages <= 5)              pNum = i+1
                else if (safePage <= 3)               pNum = i+1
                else if (safePage >= totalPages-2)    pNum = totalPages-4+i
                else                                  pNum = safePage-2+i
                return (
                  <button key={pNum} onClick={() => setPage(pNum)}
                    className={`w-8 h-8 rounded-lg text-xs font-black transition-all
                      ${safePage===pNum
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/40'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10'}`}>
                    {pNum}
                  </button>
                )
              })}
              <button onClick={() => setPage(p => Math.min(totalPages,p+1))} disabled={safePage===totalPages}
                className="p-2 rounded-lg disabled:opacity-25 hover:bg-slate-100 dark:hover:bg-white/10 transition-all group">
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-200" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Edit + Delete dialog */}
      <EditUserDialog user={editUser} open={editOpen} onClose={() => setEditOpen(false)} onSave={doSave} />
      <ConfirmDialog
        open={deleteOpen}
        title="Delete User"
        message={deleteUser ? `Permanently remove "${deleteUser.name}"? This cannot be undone.` : ''}
        confirmLabel="Delete"
        danger
        onConfirm={doDelete}
        onCancel={() => { setDeleteOpen(false); setDeleteUser(null) }}
      />
    </div>
  )
}
