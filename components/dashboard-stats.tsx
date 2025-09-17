"use client"

import { GlassCard } from "./glass-card"
import { Database, Fish, Microscope, BarChart3 } from "lucide-react"

const stats = [
  {
    title: "Active Datasets",
    value: "1,247",
    change: "+18%",
    icon: Database,
    color: "text-primary",
  },
  {
    title: "Species Catalogued",
    value: "3,456",
    change: "+12%",
    icon: Fish,
    color: "text-accent",
  },
  {
    title: "Research Locations",
    value: "89",
    change: "+5%",
    icon: Microscope,
    color: "text-secondary",
  },
  {
    title: "AI Models Active",
    value: "15",
    change: "+25%",
    icon: BarChart3,
    color: "text-destructive",
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <GlassCard key={stat.title}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-400">{stat.change}</span> from last month
                </p>
              </div>
              <div className={`p-3 rounded-lg bg-card ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </GlassCard>
        )
      })}
    </div>
  )
}
