"use client"

import * as React from "react"
import { cn } from "@/lib/evaluacion/satisfaccion/utils"
import { motion } from "framer-motion"
import { Home, FileText, BarChart3, Download, ChevronLeft } from "lucide-react"

/* --- CONTEXTO --- */
const SidebarContext = React.createContext<{
  open: boolean
  setOpen: (value: boolean) => void
}>({
  open: true,
  setOpen: () => {},
})

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(true)
  return (
    <SidebarContext.Provider value={{ open, setOpen }}>
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebar() {
  return React.useContext(SidebarContext)
}

/* --- SIDEBAR PRINCIPAL --- */
export function Sidebar2() {
  const { open, setOpen } = useSidebar()

  
   const links = [
      { href: "/evaluacion/satisfaccion/student", label: "Inicio", icon: <Home className="w-5 h-5" /> },
      { href: "/evaluacion/satisfaccion/student/surveys", label: "Encuestas", icon: <FileText className="w-5 h-5" /> },
    ]

  return (
    <motion.aside
      initial={false}
      animate={{ width: open ? 260 : 80 }}
      transition={{ duration: 0.25 }}
      className={cn(
        "flex flex-col h-screen border-r border-gray-200 bg-gradient-to-b from-white to-gray-50 shadow-md"
      )}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {open && (
          <div className="flex flex-col">
            <h1 className="text-lg font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Student Panel
            </h1>
            <p className="text-xs text-gray-500 mt-1">Control de sistema</p>
          </div>
        )}
        <button
          onClick={() => setOpen(!open)}
          className="text-gray-500 hover:text-gray-900 transition-transform"
        >
          <ChevronLeft
            className={`w-5 h-5 transform transition-transform duration-300 ${open ? "" : "rotate-180"}`}
          />
        </button>
      </div>

      {/* LINKS */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-2">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-purple-600 hover:text-white transition-all duration-200",
              open ? "justify-start" : "justify-center"
            )}
          >
            {link.icon}
            {open && <span className="font-medium">{link.label}</span>}
          </a>
        ))}
      </nav>

      {/* FOOTER */}
      {open && (
        <div className="p-4 border-t border-gray-200 text-xs text-gray-400 text-center">
          © 2025 IncaDev
        </div>
      )}
    </motion.aside>
  )
}

/* --- EXPORT DEFAULT --- */
export default function SidebarWrapper() {
  return (
    <SidebarProvider>
      <Sidebar2 />
    </SidebarProvider>
  )
}