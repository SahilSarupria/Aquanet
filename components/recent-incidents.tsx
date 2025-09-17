"use client"

import { GlassCard } from "./glass-card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin } from "lucide-react"

const incidents = [
  {
    id: 1,
    title: "New eDNA Species Detection",
    location: "Arabian Sea, Kerala Coast",
    time: "2 hours ago",
    severity: "High",
    status: "Verified",
  },
  {
    id: 2,
    title: "Otolith Morphometry Analysis",
    location: "Bay of Bengal, Tamil Nadu",
    time: "4 hours ago",
    severity: "Medium",
    status: "Processing",
  },
  {
    id: 3,
    title: "Fish Abundance Survey",
    location: "Lakshadweep Islands",
    time: "6 hours ago",
    severity: "High",
    status: "Active",
  },
  {
    id: 4,
    title: "Molecular Taxonomy Update",
    location: "Andaman Sea",
    time: "8 hours ago",
    severity: "Low",
    status: "Completed",
  },
]

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "Critical":
      return "bg-destructive text-destructive-foreground"
    case "High":
      return "bg-orange-500 text-white"
    case "Medium":
      return "bg-yellow-500 text-black"
    case "Low":
      return "bg-green-500 text-white"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function RecentIncidents() {
  return (
    <GlassCard>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Research Activities</h3>
        <div className="space-y-3">
          {incidents.map((incident) => (
            <div key={incident.id} className="flex items-center justify-between p-3 rounded-lg bg-card/50">
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{incident.title}</h4>
                <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{incident.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{incident.time}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={getSeverityColor(incident.severity)}>{incident.severity}</Badge>
                <Badge variant="outline">{incident.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  )
}
