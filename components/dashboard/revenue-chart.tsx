"use client"

import { motion } from "framer-motion"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"

const dataMonthly = [
  { name: "Ene", ingresos: 4200, gastos: 2800 },
  { name: "Feb", ingresos: 5100, gastos: 3200 },
  { name: "Mar", ingresos: 4800, gastos: 2900 },
  { name: "Abr", ingresos: 6300, gastos: 3500 },
  { name: "May", ingresos: 7200, gastos: 3800 },
  { name: "Jun", ingresos: 6800, gastos: 3400 },
  { name: "Jul", ingresos: 8100, gastos: 4200 },
  { name: "Ago", ingresos: 9400, gastos: 4600 },
  { name: "Sep", ingresos: 8700, gastos: 4100 },
  { name: "Oct", ingresos: 10200, gastos: 4800 },
  { name: "Nov", ingresos: 11500, gastos: 5100 },
  { name: "Dic", ingresos: 12800, gastos: 5400 },
]

const dataWeekly = [
  { name: "Lun", ingresos: 1800, gastos: 900 },
  { name: "Mar", ingresos: 2200, gastos: 1100 },
  { name: "Mie", ingresos: 1900, gastos: 950 },
  { name: "Jue", ingresos: 2800, gastos: 1300 },
  { name: "Vie", ingresos: 3200, gastos: 1500 },
  { name: "Sab", ingresos: 2400, gastos: 1000 },
  { name: "Dom", ingresos: 1600, gastos: 700 },
]

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string; color: string }>; label?: string }) {
  if (!active || !payload || !payload.length) return null

  return (
    <div className="rounded-lg border border-border bg-card p-3 shadow-xl">
      <p className="mb-2 text-xs font-medium text-muted-foreground">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2">
          <div
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-xs capitalize text-muted-foreground">
            {entry.dataKey}:
          </span>
          <span className="text-xs font-semibold text-foreground">
            ${entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  )
}

export function RevenueChart() {
  const [period, setPeriod] = useState<"weekly" | "monthly">("monthly")
  const data = period === "monthly" ? dataMonthly : dataWeekly

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Ingresos vs Gastos
          </CardTitle>
          <Tabs value={period} onValueChange={(v) => setPeriod(v as "weekly" | "monthly")}>
            <TabsList className="h-8 bg-secondary">
              <TabsTrigger value="weekly" className="text-xs px-3 py-1">
                Semanal
              </TabsTrigger>
              <TabsTrigger value="monthly" className="text-xs px-3 py-1">
                Mensual
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="pb-4">
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorGastos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 4%, 14%)" vertical={false} />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "hsl(240, 5%, 55%)" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "hsl(240, 5%, 55%)" }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="ingresos"
                  stroke="hsl(160, 84%, 39%)"
                  strokeWidth={2}
                  fill="url(#colorIngresos)"
                  animationDuration={1500}
                  animationEasing="ease-out"
                />
                <Area
                  type="monotone"
                  dataKey="gastos"
                  stroke="hsl(217, 91%, 60%)"
                  strokeWidth={2}
                  fill="url(#colorGastos)"
                  animationDuration={1500}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs text-muted-foreground">Ingresos</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-blue-400" />
              <span className="text-xs text-muted-foreground">Gastos</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
