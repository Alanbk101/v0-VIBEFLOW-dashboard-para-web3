"use client"

import {
  DollarSign,
  UserPlus,
  Heart,
  Flame,
} from "lucide-react"
import { DashboardHeader } from "./dashboard-header"
import { MetricCard } from "./metric-card"
import { RevenueChart } from "./revenue-chart"
import { TokenChart } from "./token-chart"
import { LiveFeed } from "./live-feed"
import { AIInsights } from "./ai-insights"
import { PerformanceGrid } from "./performance-grid"
import { BlockchainBackground } from "./blockchain-background"

const metrics = [
  {
    title: "Ventas Totales",
    value: 124500,
    prefix: "$",
    suffix: "",
    decimals: 0,
    change: 12.5,
    changeLabel: "vs mes anterior",
    icon: DollarSign,
    accentColor: "text-emerald-400",
  },
  {
    title: "CAC",
    value: 48.2,
    prefix: "$",
    suffix: "",
    decimals: 2,
    change: -3.2,
    changeLabel: "vs mes anterior",
    icon: UserPlus,
    accentColor: "text-blue-400",
  },
  {
    title: "LTV",
    value: 2840,
    prefix: "$",
    suffix: "",
    decimals: 0,
    change: 8.7,
    changeLabel: "vs mes anterior",
    icon: Heart,
    accentColor: "text-emerald-400",
  },
  {
    title: "Burn Rate",
    value: 18500,
    prefix: "$",
    suffix: "/mes",
    decimals: 0,
    change: -5.1,
    changeLabel: "vs mes anterior",
    icon: Flame,
    accentColor: "text-amber-400",
  },
]

export function DashboardShell() {
  return (
    <div className="relative min-h-screen bg-background">
      <BlockchainBackground />
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
        <DashboardHeader />

        {/* Metric Cards - Bento Row */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <MetricCard
              key={metric.title}
              index={index}
              {...metric}
            />
          ))}
        </div>

        {/* Main Grid - Charts + Feed */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Revenue Chart - spans 8 cols */}
          <div className="lg:col-span-8">
            <RevenueChart />
          </div>

          {/* Token Chart - spans 4 cols */}
          <div className="lg:col-span-4">
            <TokenChart />
          </div>
        </div>

        {/* Bottom Grid - Feed + Insights + Performance */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Live Feed - spans 4 cols */}
          <div className="lg:col-span-4">
            <LiveFeed />
          </div>

          {/* AI Insights - spans 4 cols */}
          <div className="lg:col-span-4">
            <AIInsights />
          </div>

          {/* Performance Grid - spans 4 cols */}
          <div className="lg:col-span-4">
            <PerformanceGrid />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 flex items-center justify-between border-t border-border/50 pt-4 pb-6">
          <p className="text-xs text-muted-foreground">
            VibeFlow v0.1.0 — Datos actualizados en tiempo real
          </p>
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs text-muted-foreground">Todos los sistemas operativos</span>
          </div>
        </footer>
      </div>
    </div>
  )
}
