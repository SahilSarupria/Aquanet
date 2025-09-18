"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import OceanographicModule from "@/components/oceanographic-module"
import BiodiversityModule from "@/components/biodiversity-module"
import OtolithModule from "@/components/otolith-module"
import TaxonomicModule from "@/components/taxonomic-module"
import {
  Activity,
  Database,
  Fish,
  Waves,
  Microscope,
  BarChart3,
  MapPin,
  TrendingUp,
  Droplets,
  Thermometer,
  Wind,
  Zap,
} from "lucide-react"

export default function Dashboard() {
  const [activeModule, setActiveModule] = useState("overview")

  const modules = [
    { id: "oceanographic", name: "Oceanographic Data", icon: Waves, color: "bg-chart-1" },
    { id: "biodiversity", name: "Biodiversity & Fish", icon: Fish, color: "bg-chart-2" },
    { id: "otolith", name: "Otolith Analysis", icon: Activity, color: "bg-chart-3" },
    { id: "taxonomy", name: "Taxonomic Classification", icon: Database, color: "bg-chart-4" },
    { id: "molecular", name: "Molecular Biology & eDNA", icon: Microscope, color: "bg-chart-5" },
    { id: "analytics", name: "Data Integration & Analytics", icon: BarChart3, color: "bg-primary" },
  ]

  const realtimeData = [
    { label: "Sea Surface Temperature", value: "28.5°C", trend: "+0.3", icon: Thermometer },
    { label: "Salinity", value: "35.2 PSU", trend: "-0.1", icon: Droplets },
    { label: "Current Speed", value: "1.2 m/s", trend: "+0.05", icon: Wind },
    { label: "pH Level", value: "8.1", trend: "-0.02", icon: Zap },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Waves className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">CMLRE Marine Data Platform</h1>
                <p className="text-sm text-muted-foreground">Centre for Marine Living Resources and Ecology</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="bg-accent/20 text-accent border-accent/30">
                <Activity className="w-3 h-3 mr-1" />
                Live Data
              </Badge>
              <Button variant="outline" size="sm">
                <MapPin className="w-4 h-4 mr-2" />
                Indian EEZ
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeModule} onValueChange={setActiveModule} className="space-y-8">
          {/* Navigation Tabs */}
          <TabsList className="grid w-full grid-cols-7 bg-card/50 backdrop-blur-sm">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Overview
            </TabsTrigger>
            {modules.map((module) => (
              <TabsTrigger
                key={module.id}
                value={module.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <module.icon className="w-4 h-4 mr-2" />
                {module.name.split(" ")[0]}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Real-time Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {realtimeData.map((metric, index) => (
                <Card
                  key={index}
                  className="bg-card/60 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                          <metric.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{metric.label}</p>
                          <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={metric.trend.startsWith("+") ? "default" : "secondary"} className="text-xs">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          {metric.trend}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Module Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((module) => (
                <Card
                  key={module.id}
                  className="bg-card/60 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-300 group cursor-pointer"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-12 h-12 ${module.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                        >
                          <module.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg text-foreground">{module.name}</CardTitle>
                          <CardDescription className="text-muted-foreground">
                            {module.id === "oceanographic" && "Physical & chemical parameters"}
                            {module.id === "biodiversity" && "Species data & abundance"}
                            {module.id === "otolith" && "Fish ear bone analysis"}
                            {module.id === "taxonomy" && "Species classification"}
                            {module.id === "molecular" && "eDNA & genetic analysis"}
                            {module.id === "analytics" && "Cross-disciplinary insights"}
                          </CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Data Completeness</span>
                        <span className="text-foreground font-medium">
                          {module.id === "oceanographic" && "94%"}
                          {module.id === "biodiversity" && "87%"}
                          {module.id === "otolith" && "76%"}
                          {module.id === "taxonomy" && "91%"}
                          {module.id === "molecular" && "68%"}
                          {module.id === "analytics" && "82%"}
                        </span>
                      </div>
                      <Progress
                        value={
                          module.id === "oceanographic"
                            ? 94
                            : module.id === "biodiversity"
                              ? 87
                              : module.id === "otolith"
                                ? 76
                                : module.id === "taxonomy"
                                  ? 91
                                  : module.id === "molecular"
                                    ? 68
                                    : 82
                        }
                        className="h-2"
                      />
                      <div className="flex justify-between items-center pt-2">
                        <Badge variant="outline" className="text-xs">
                          {module.id === "oceanographic" && "2.3M records"}
                          {module.id === "biodiversity" && "156K species"}
                          {module.id === "otolith" && "45K samples"}
                          {module.id === "taxonomy" && "89K classifications"}
                          {module.id === "molecular" && "12K sequences"}
                          {module.id === "analytics" && "1.2M correlations"}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setActiveModule(module.id)}
                          className="text-primary hover:text-primary-foreground hover:bg-primary"
                        >
                          Explore →
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Data Ingestion Status */}
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="w-5 h-5 text-primary" />
                  <span>Data Ingestion Status</span>
                </CardTitle>
                <CardDescription>Real-time monitoring of data collection and processing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Oceanographic Sensors</span>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                    </div>
                    <Progress value={98} className="h-2" />
                    <p className="text-xs text-muted-foreground">Last update: 2 minutes ago</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Species Observations</span>
                      <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Processing</Badge>
                    </div>
                    <Progress value={73} className="h-2" />
                    <p className="text-xs text-muted-foreground">Processing batch: 1,247 records</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">eDNA Samples</span>
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Queued</Badge>
                    </div>
                    <Progress value={45} className="h-2" />
                    <p className="text-xs text-muted-foreground">Queue: 89 samples pending</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Oceanographic Data Module */}
          <TabsContent value="oceanographic" className="space-y-8">
            <OceanographicModule />
          </TabsContent>

          {/* Biodiversity Module */}
          <TabsContent value="biodiversity" className="space-y-8">
            <BiodiversityModule />
          </TabsContent>

          {/* Otolith Analysis Module */}
          <TabsContent value="otolith" className="space-y-8">
            <OtolithModule />
          </TabsContent>

          {/* Taxonomic Classification Module */}
          <TabsContent value="taxonomy" className="space-y-8">
            <TaxonomicModule />
          </TabsContent>

          {/* Module Placeholder Tabs */}
          {modules
            .filter(
              (m) => m.id !== "oceanographic" && m.id !== "biodiversity" && m.id !== "otolith" && m.id !== "taxonomy",
            )
            .map((module) => (
              <TabsContent key={module.id} value={module.id} className="space-y-8">
                <Card className="bg-card/60 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className={`w-10 h-10 ${module.color} rounded-lg flex items-center justify-center`}>
                        <module.icon className="w-6 h-6 text-white" />
                      </div>
                      <span>{module.name} Module</span>
                    </CardTitle>
                    <CardDescription>
                      Advanced tools and visualizations for {module.name.toLowerCase()} analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <module.icon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">{module.name} Interface</h3>
                      <p className="text-muted-foreground mb-6">
                        This module will contain specialized tools for {module.name.toLowerCase()} research and
                        analysis.
                      </p>
                      <Button className="bg-primary hover:bg-primary/90">Coming Soon</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
        </Tabs>
      </div>
    </div>
  )
}
