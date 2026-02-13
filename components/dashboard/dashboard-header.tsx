"use client"

import { motion } from "framer-motion"
import { Activity, Bell, Search, Command } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function DashboardHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15">
          <Activity className="h-5 w-5 text-emerald-400" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              VibeFlow
            </h1>
            <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px] px-1.5">
              BETA
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Centro de Comando Web3
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex h-9 items-center gap-2 rounded-lg border border-border/50 bg-secondary/50 px-3 text-muted-foreground transition-colors hover:border-border">
          <Search className="h-3.5 w-3.5" />
          <span className="hidden text-xs md:block">Buscar metricas...</span>
          <div className="ml-2 hidden items-center gap-0.5 md:flex">
            <kbd className="flex h-5 items-center rounded border border-border bg-background px-1.5 text-[10px] font-mono text-muted-foreground">
              <Command className="mr-0.5 h-2.5 w-2.5" />K
            </kbd>
          </div>
        </div>
        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 bg-secondary/50 text-muted-foreground transition-colors hover:border-border hover:text-foreground"
          aria-label="Notificaciones"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-[8px] font-bold text-white">
            3
          </span>
        </button>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 bg-emerald-500/15">
          <span className="text-xs font-bold text-emerald-400">VF</span>
        </div>
      </div>
    </motion.header>
  )
}
