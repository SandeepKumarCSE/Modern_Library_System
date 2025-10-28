import React, { createContext, useCallback, useContext, useMemo, useState } from 'react'

type ToastVariant = 'success' | 'error' | 'info'

export type Toast = {
  id: number
  title: string
  description?: string
  variant?: ToastVariant
  timeout?: number
}

type ToastContextType = {
  show: (t: Omit<Toast, 'id'>) => void
}

const ToastContext = createContext<ToastContextType | null>(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const show = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Date.now() + Math.random()
    const toast: Toast = { id, timeout: 3000, variant: 'info', ...t }
    setToasts(prev => [...prev, toast])
    window.setTimeout(() => {
      setToasts(prev => prev.filter(x => x.id !== id))
    }, toast.timeout)
  }, [])

  const value = useMemo(() => ({ show }), [show])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        {toasts.map(t => (
          <div key={t.id} className={`glass px-4 py-3 min-w-[220px] shadow-lg border ${
            t.variant === 'success' ? 'border-green-500/30' : t.variant === 'error' ? 'border-red-500/30' : 'border-white/10'
          }`}>
            <div className="text-sm font-medium">
              {t.title}
            </div>
            {t.description && (
              <div className="mt-0.5 text-xs text-white/70">{t.description}</div>
            )}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
