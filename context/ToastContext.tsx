"use client"

import { createContext, useContext, useState } from "react"

interface ToastContextType {
  show: (msg: string) => void
}

const ToastContext = createContext<ToastContextType>({
  show: () => {},
})

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState({ msg: "", visible: false })

  const show = (msg: string) => {
    setToast({ msg, visible: true })
    setTimeout(() => {
      setToast({ msg: "", visible: false })
    }, 3000)
  }

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      {toast.visible && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-(--primary) text-white px-8 py-4 rounded-xl shadow-2xl animate-bounce font-bold tracking-wide">
          {toast.msg}
        </div>
      )}
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}