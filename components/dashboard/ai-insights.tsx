"use client"

import { motion } from "framer-motion"
import { Sparkles, AlertTriangle, TrendingUp, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface Insight {
  id: number
  title: string
  description: string
  priority: "alta" | "media" | "baja"
  metric: string
  progress: number
}

const insights: Insight[] = [
  {
    id: 1,
    title: "CAC en aumento",
    description: "Tu costo de adquisicion subio un 18% esta semana. Considera optimizar campanas en Discord y Twitter.",
    priority: "alta",
    metric: "CAC",
    progress: 78,
  },
  {
    id: 2,
    title: "LTV por encima del objetivo",
    description: "El valor de vida del cliente supero la meta mensual. Mantener la estrategia actual de retencion.",
    priority: "baja",
    metric: "LTV",
    progress: 92,
  },
  {
    id: 3,
    title: "Burn Rate estable",
    description: "El ritmo de gasto se mantiene en el rango esperado. Runway estimado: 14 meses.",
    priority: "media",
    metric: "Burn Rate",
    progress: 55,
  },
]

const priorityConfig = {
  alta: {
    color: "bg-red-500/15 text-red-400 border-red-500/20",
    icon: AlertTriangle,
    progressColor: "bg-red-400",
  },
  media: {
    color: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    icon: TrendingUp,
    progressColor: "bg-amber-500",
  },
  baja: {
    color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    icon: TrendingUp,
    progressColor: "bg-emerald-500",
  },
}

export function AIInsights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/15">
                <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              </div>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Insights con IA
              </CardTitle>
            </div>
            <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs">
              3 activos
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pb-4">
          <div className="flex flex-col gap-3">
            {insights.map((insight, index) => {
              const config = priorityConfig[insight.priority]
              const PriorityIcon = config.icon
              return (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  className="group cursor-pointer rounded-lg border border-border/50 p-3 transition-all hover:border-border hover:bg-secondary/30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Badge className={cn("border text-[10px] px-1.5 py-0", config.color)}>
                          <PriorityIcon className="mr-1 h-2.5 w-2.5" />
                          {insight.priority}
                        </Badge>
                        <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                          {insight.metric}
                        </span>
                      </div>
                      <h4 className="mt-1.5 text-sm font-medium text-foreground">
                        {insight.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {insight.description}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Progreso</span>
                      <span className="font-medium text-foreground">{insight.progress}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <motion.div
                        className={cn("h-full rounded-full", config.progressColor)}
                        initial={{ width: 0 }}
                        animate={{ width: `${insight.progress}%` }}
                        transition={{ duration: 1.2, delay: 1 + index * 0.15, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
