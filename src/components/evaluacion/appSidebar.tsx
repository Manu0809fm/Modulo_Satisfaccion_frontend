"use client"

import * as React from "react"
import { useState } from "react"

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/evaluacion/satisfaccion/ui/ui/sidebar"

import { Button } from "@/components/evaluacion/satisfaccion/ui/ui/button"

import {
  Home,
  FileText,
  BarChart,
  PieChart,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

export function AppSidebar() {
  const [expanded, setExpanded] = useState(true)
  const toggle = () => setExpanded((v) => !v)
  const variant = expanded ? "default" : "icon"

  return (
    <Sidebar variant={variant} className="bg-white dark:bg-gray-900 border-r dark:border-gray-700 text-gray-800 dark:text-gray-200">
      
      <div className="flex flex-col h-full">

        {/* HEADER */}
        <SidebarHeader>
          <div className="flex items-center justify-between w-full">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggle}
              className="h-8 w-8 text-gray-800 dark:text-gray-200"
              aria-label={expanded ? "Colapsar sidebar" : "Expandir sidebar"}
            >
              {expanded ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </Button>

            <div className="flex items-center justify-center">
              {expanded ? (
                <img
                  src="/ISOLOGOTIPO_HORIZONTAL.svg"
                  alt="Logo Horizontal"
                  className="h-12 object-contain"
                />
              ) : (
                <img
                  src="/LOGOTIPO_1024x1024.svg"
                  alt="Logo Pequeño"
                  className="h-12 w-12 object-contain"
                />
              )}
            </div>

            <div className="w-8" />
          </div>
        </SidebarHeader>

        {/* CONTENT */}
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="text-gray-800 dark:text-gray-200">
              {expanded ? "General" : ""}
            </SidebarGroupLabel>

            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/evaluacion/satisfaccion/admin/dashboard" className="flex items-center gap-3">
                    <Home className="h-4 w-4" />
                    {expanded && <span>Dashboard</span>}
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/evaluacion/satisfaccion/admin/encuestas" className="flex items-center gap-3">
                    <FileText className="h-4 w-4" />
                    {expanded && <span>Encuestas</span>}
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/evaluacion/satisfaccion/admin/reportes" className="flex items-center gap-3">
                    <BarChart className="h-4 w-4" />
                    {expanded && <span>Reportes</span>}
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/evaluacion/satisfaccion/admin/analysis" className="flex items-center gap-3">
                    <PieChart className="h-4 w-4" />
                    {expanded && <span>Análisis</span>}
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="text-gray-800 dark:text-gray-200">
              {expanded ? "Configuración" : ""}
            </SidebarGroupLabel>

            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/configuracion" className="flex items-center gap-3">
                    <Settings className="h-4 w-4" />
                    {expanded && <span>Ajustes</span>}
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        {/* FOOTER */}
        <SidebarFooter className="mt-auto">
          <div className="flex items-center justify-between w-full text-sm">
            {expanded ? (
              <span className="text-gray-600 dark:text-gray-400">Usuario no autenticado</span>
            ) : (
              <span className="sr-only">Usuario</span>
            )}

            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-800 dark:text-gray-200">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </SidebarFooter>

      </div>
    </Sidebar>
  )
}

export default AppSidebar
