import { createContext, useContext, useState, useCallback } from 'react'
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react'
/* eslint-disable react-refresh/only-export-components */

const ToastContext = createContext()

const ICONS = {
  success: CheckCircle,
  error:   XCircle,
  info:    Info,
  warning: AlertTriangle,
}
const STYLES = {
  success: 'from-emerald-500/20 border-emerald-500/30 text-emerald-600 dark:text-emerald-400',
  error:   'from-rose-500/20   border-rose-500/30   text-rose-600   dark:text-rose-400',
  info:    'from-indigo-500/20 border-indigo-500/30 text-indigo-600 dark:text-indigo-400',
  warning: 'from-amber-500/20  border-amber-500/30  text-amber-600  dark:text-amber-400',
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const add = useCallback((type, message) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, type, message }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000)
  }, [])

  const remove = useCallback(id => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ add }}>
      {children}
      {/* Container */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col-reverse gap-2 pointer-events-none">
        {toasts.map(t => {
          const Icon = ICONS[t.type] || Info
          return (
            <div
              key={t.id}
              className={`
                pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl border
                bg-gradient-to-r ${STYLES[t.type] || STYLES.info}
                shadow-2xl backdrop-blur-xl
                animate-[slideIn_0.3s_ease-out]
                min-w-[240px] max-w-[380px]
              `}
            >
              <Icon className="w-4.5 h-4.5 shrink-0" />
              <p className="flex-1 text-sm font-medium">{t.message}</p>
              <button onClick={() => remove(t.id)}
                className="shrink-0 p-0.5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )
        })}
      </div>
      <style>{`
        @keyframes slideIn {
          from { opacity:0; transform:translateX(100%); }
          to   { opacity:1; transform:translateX(0%); }
        }
      `}</style>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be inside ToastProvider')
  return ctx
}
