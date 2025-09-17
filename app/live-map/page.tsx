"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { GlassCard } from "@/components/glass-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, MapPin, Filter, Fish, Microscope, Database } from "lucide-react"

const mockIncidents = [
  {
    id: 1,
    type: "eDNA Detection",
    severity: "High",
    location: "Arabian Sea, Kerala Coast",
    time: "2 hours ago",
    coordinates: { lat: 10.8505, lng: 76.2711 },
    icon: Database,
    color: "bg-blue-500",
  },
  {
    id: 2,
    type: "Fish Survey",
    severity: "Medium",
    location: "Bay of Bengal, Tamil Nadu",
    time: "4 hours ago",
    coordinates: { lat: 13.0827, lng: 80.2707 },
    icon: Fish,
    color: "bg-green-500",
  },
  {
    id: 3,
    type: "Otolith Analysis",
    severity: "High",
    location: "Lakshadweep Islands",
    time: "6 hours ago",
    coordinates: { lat: 10.5667, lng: 72.6417 },
    icon: Microscope,
    color: "bg-purple-500",
  },
]

export default function LiveMapPage() {
  const [timeFilter, setTimeFilter] = useState("all")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: "url(/images/mountain-coastal-bg.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navigation />

        <main className="pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">Marine Data Visualization</h1>
            <p className="text-muted-foreground">
              Real-time oceanographic and biodiversity data with advanced filtering
            </p>
          </div>

          {/* Filters */}
          <div className="mb-6">
            <GlassCard>
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">Filters:</span>
                </div>

                <Select value={timeFilter} onValueChange={setTimeFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Time Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="1h">Last Hour</SelectItem>
                    <SelectItem value="6h">Last 6 Hours</SelectItem>
                    <SelectItem value="24h">Last 24 Hours</SelectItem>
                    <SelectItem value="7d">Last 7 Days</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={severityFilter} onValueChange={setSeverityFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Data Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="edna">eDNA Analysis</SelectItem>
                    <SelectItem value="fish-survey">Fish Survey</SelectItem>
                    <SelectItem value="otolith">Otolith Analysis</SelectItem>
                    <SelectItem value="oceanographic">Oceanographic</SelectItem>
                    <SelectItem value="molecular">Molecular Biology</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" size="sm">
                  Clear Filters
                </Button>
              </div>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map Area */}
            <div className="lg:col-span-2">
              <GlassCard>
                <div className="h-96 bg-muted/20 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20"></div>
                  <div className="relative z-10 text-center">
                    <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">Interactive Map</h3>
                    <p className="text-muted-foreground">Marine biodiversity data visualization would appear here</p>
                  </div>

                  {/* Mock map markers */}
                  <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
                  <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-purple-500 rounded-full animate-pulse"></div>
                </div>
              </GlassCard>
            </div>

            {/* Research Activity List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Active Research</h2>

              {mockIncidents.map((incident) => {
                const Icon = incident.icon
                return (
                  <GlassCard key={incident.id}>
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 ${incident.color} rounded-lg flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">{incident.type}</h3>
                          <Badge variant={incident.severity === "High" ? "destructive" : "secondary"}>
                            {incident.severity}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                          <MapPin className="w-3 h-3" />
                          <span>{incident.location}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{incident.time}</span>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                )
              })}

              <Button className="w-full bg-transparent" variant="outline">
                Load More Activities
              </Button>
            </div>
          </div>

          {/* Map Legend */}
          <div className="mt-6">
            <GlassCard>
              <h3 className="text-lg font-semibold text-foreground mb-4">Data Legend</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-muted-foreground">eDNA Detection</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Fish Survey</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Otolith Analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-cyan-500 rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Oceanographic</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </main>
      </div>
    </div>
  )
}
