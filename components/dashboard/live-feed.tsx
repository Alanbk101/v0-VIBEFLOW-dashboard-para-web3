"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Users,
  ShoppingCart,
  Zap,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface FeedItem {
  id: number
  type: "venta" | "usuario" | "transaccion" | "evento"
  message: string
  amount?: string
  timestamp: string
  positive: boolean
}

const feedTemplates: Omit<FeedItem, "id" | "timestamp">[] = [
  { type: "venta", message: "Nueva venta completada", amount: "+$2,450", positive: true },
  { type: "usuario", message: "Nuevo usuario registrado", positive: true },
  { type: "transaccion", message: "Transaccion on-chain confirmada", amount: "+0.85 ETH", positive: true },
  { type: "venta", message: "Suscripcion Premium activada", amount: "+$99", positive: true },
  { type: "evento", message: "Pico de trafico detectado", positive: true },
  { type: "transaccion", message: "Retiro procesado", amount: "-$1,200", positive: false },
  { type: "usuario", message: "3 usuarios actualizaron plan", positive: true },
  { type: "venta", message: "Pago recurrente procesado", amount: "+$450", positive: true },
  { type: "evento", message: "Smart contract ejecutado", positive: true },
  { type: "transaccion", message: "Staking reward reclamado", amount: "+0.12 ETH", positive: true },
]

const iconMap = {
  venta: ShoppingCart,
  usuario: Users,
  transaccion: Wallet,
  evento: Zap,
}

export function LiveFeed() {
  const [items, setItems] = useState<FeedItem[]>([])

  useEffect(() => {
    const initial: FeedItem[] = feedTemplates.slice(0, 5).map((t, i) => ({
      ...t,
      id: i,
      timestamp: `hace ${5 - i}m`,
    }))
    setItems(initial)

    let counter = 5
    const interval = setInterval(() => {
      const template = feedTemplates[counter % feedTemplates.length]
      const newItem: FeedItem = {
        ...template,
        id: counter,
        timestamp: "ahora",
      }
      setItems((prev) => {
        const updated = [newItem, ...prev.slice(0, 6)]
        return updated.map((item, i) => ({
          ...item,
          timestamp: i === 0 ? "ahora" : `hace ${i}m`,
        }))
      })
      counter++
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="h-full"
    >
      <Card className="h-full border-border/50 bg-card/80 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Actividad en Vivo
            </CardTitle>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs text-emerald-400">En vivo</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pb-4">
          <div className="flex flex-col gap-1">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((item) => {
                const Icon = iconMap[item.type]
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-secondary/50"
                  >
                    <div className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                      item.positive ? "bg-emerald-500/10 text-emerald-400" : "bg-destructive/10 text-destructive"
                    )}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <p className="truncate text-sm text-foreground">{item.message}</p>
                      <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                    </div>
                    {item.amount && (
                      <div className="flex shrink-0 items-center gap-1">
                        {item.positive ? (
                          <ArrowUpRight className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 text-destructive" />
                        )}
                        <span className={cn(
                          "text-xs font-semibold",
                          item.positive ? "text-emerald-400" : "text-destructive"
                        )}>
                          {item.amount}
                        </span>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
