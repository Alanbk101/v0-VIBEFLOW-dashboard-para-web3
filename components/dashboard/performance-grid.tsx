"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface PerformanceItem {
  label: string
  value: string
  change: string
  positive: boolean
  bar: number
}

const items: PerformanceItem[] = [
  { label: "Conversion Rate", value: "4.2%", change: "+0.8%", positive: true, bar: 42 },
  { label: "Avg. Session", value: "8m 24s", change: "+1m 12s", positive: true, bar: 68 },
  { label: "Bounce Rate", value: "32%", change: "-5%", positive: true, bar: 32 },
  { label: "Daily Active Users", value: "2,847", change: "+234", positive: true, bar: 71 },
  { label: "Churn Rate", value: "2.1%", change: "+0.3%", positive: false, bar: 21 },
  { label: "NPS Score", value: "72", change: "+4", positive: true, bar: 72 },
]

export function PerformanceGrid() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Rendimiento General
          </CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {items.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.9 + i * 0.05 }}
                className="rounded-lg border border-border/30 bg-secondary/30 p-3"
              >
                <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-lg font-bold text-foreground">{item.value}</span>
                  <span className={cn(
                    "text-[10px] font-semibold",
                    item.positive ? "text-emerald-400" : "text-red-400"
                  )}>
                    {item.change}
                  </span>
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    className={cn(
                      "h-full rounded-full",
                      item.positive ? "bg-emerald-500" : "bg-red-400"
                    )}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.bar}%` }}
                    transition={{ duration: 1, delay: 1 + i * 0.1, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
