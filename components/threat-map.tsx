"use client"

import { GlassCard } from "./glass-card"
import { Button } from "@/components/ui/button"
import { MapPin, Filter, Layers } from "lucide-react"

export function ThreatMap() {
  return (
    <GlassCard className="h-96">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Marine Data Visualization</h3>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          <Button variant="outline" size="sm">
            <Layers className="w-4 h-4 mr-2" />
            Layers
          </Button>
        </div>
      </div>

      <div className="relative h-full bg-card/30 rounded-lg overflow-hidden">
        {/* Placeholder for map - in real implementation, this would be a map component */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">Interactive map will load here</p>
            <p className="text-sm text-muted-foreground mt-1">Showing oceanographic data and species distribution</p>
          </div>
        </div>

        {/* Sample research location indicators */}
        <div className="absolute top-4 left-4 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
        <div className="absolute top-12 right-8 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-8 left-12 w-3 h-3 bg-cyan-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-4 right-4 w-3 h-3 bg-purple-500 rounded-full"></div>
      </div>
    </GlassCard>
  )
}
