"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts"
import {
  Thermometer,
  Droplets,
  Wind,
  Zap,
  MapPin,
  Filter,
  Download,
  RefreshCw,
  TrendingUp,
  Activity,
} from "lucide-react"

// Mock data for oceanographic parameters
const temperatureData = [
  { time: "00:00", surface: 28.5, depth10: 27.8, depth50: 24.2, depth100: 18.5 },
  { time: "04:00", surface: 28.2, depth10: 27.5, depth50: 24.0, depth100: 18.3 },
  { time: "08:00", surface: 29.1, depth10: 28.2, depth50: 24.5, depth100: 18.7 },
  { time: "12:00", surface: 30.2, depth10: 29.0, depth50: 25.1, depth100: 19.2 },
  { time: "16:00", surface: 31.5, depth10: 30.1, depth50: 25.8, depth100: 19.8 },
  { time: "20:00", surface: 30.8, depth10: 29.5, depth50: 25.3, depth100: 19.4 },
]

const salinityData = [
  { time: "00:00", surface: 35.2, depth10: 35.4, depth50: 35.8, depth100: 36.2 },
  { time: "04:00", surface: 35.1, depth10: 35.3, depth50: 35.7, depth100: 36.1 },
  { time: "08:00", surface: 35.3, depth10: 35.5, depth50: 35.9, depth100: 36.3 },
  { time: "12:00", surface: 35.0, depth10: 35.2, depth50: 35.6, depth100: 36.0 },
  { time: "16:00", surface: 34.9, depth10: 35.1, depth50: 35.5, depth100: 35.9 },
  { time: "20:00", surface: 35.1, depth10: 35.3, depth50: 35.7, depth100: 36.1 },
]

const currentData = [
  { time: "00:00", speed: 1.2, direction: 45, u: 0.85, v: 0.85 },
  { time: "04:00", speed: 1.5, direction: 52, u: 0.93, v: 1.18 },
  { time: "08:00", speed: 1.8, direction: 38, u: 1.13, v: 1.42 },
  { time: "12:00", speed: 2.1, direction: 42, u: 1.56, v: 1.4 },
  { time: "16:00", speed: 1.9, direction: 48, u: 1.27, v: 1.42 },
  { time: "20:00", speed: 1.4, direction: 55, u: 0.8, v: 1.15 },
]

const depthProfileData = [
  { depth: 0, temperature: 30.2, salinity: 35.0, oxygen: 6.8, ph: 8.1 },
  { depth: 10, temperature: 29.0, salinity: 35.2, oxygen: 6.5, ph: 8.0 },
  { depth: 25, temperature: 26.5, salinity: 35.6, oxygen: 5.9, ph: 7.9 },
  { depth: 50, temperature: 25.1, salinity: 35.9, oxygen: 5.2, ph: 7.8 },
  { depth: 75, temperature: 21.8, salinity: 36.1, oxygen: 4.8, ph: 7.7 },
  { depth: 100, temperature: 19.2, salinity: 36.3, oxygen: 4.5, ph: 7.6 },
  { depth: 150, temperature: 16.5, salinity: 36.4, oxygen: 4.2, ph: 7.5 },
  { depth: 200, temperature: 14.2, salinity: 36.5, oxygen: 4.0, ph: 7.4 },
]

const correlationData = [
  { temperature: 30.2, salinity: 35.0, ph: 8.1, oxygen: 6.8 },
  { temperature: 29.0, salinity: 35.2, ph: 8.0, oxygen: 6.5 },
  { temperature: 26.5, salinity: 35.6, ph: 7.9, oxygen: 5.9 },
  { temperature: 25.1, salinity: 35.9, ph: 7.8, oxygen: 5.2 },
  { temperature: 21.8, salinity: 36.1, ph: 7.7, oxygen: 4.8 },
  { temperature: 19.2, salinity: 36.3, ph: 7.6, oxygen: 4.5 },
  { temperature: 16.5, salinity: 36.4, ph: 7.5, oxygen: 4.2 },
  { temperature: 14.2, salinity: 36.5, ph: 7.4, oxygen: 4.0 },
]

export default function OceanographicModule() {
  const [selectedParameter, setSelectedParameter] = useState("temperature")
  const [timeRange, setTimeRange] = useState("24h")
  const [depthRange, setDepthRange] = useState([0, 200])
  const [selectedStation, setSelectedStation] = useState("station-1")

  const parameters = [
    { id: "temperature", name: "Temperature", icon: Thermometer, unit: "°C", color: "#ef4444" },
    { id: "salinity", name: "Salinity", icon: Droplets, unit: "PSU", color: "#3b82f6" },
    { id: "current", name: "Current", icon: Wind, unit: "m/s", color: "#10b981" },
    { id: "ph", name: "pH Level", icon: Zap, unit: "pH", color: "#f59e0b" },
  ]

  const stations = [
    { id: "station-1", name: "Arabian Sea - Station 1", lat: "15.5°N", lon: "68.2°E" },
    { id: "station-2", name: "Bay of Bengal - Station 2", lat: "13.1°N", lon: "80.3°E" },
    { id: "station-3", name: "Indian Ocean - Station 3", lat: "8.5°N", lon: "76.9°E" },
  ]

  return (
    <div className="space-y-8">
      {/* Header Controls */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Oceanographic Data Module</h2>
          <p className="text-muted-foreground">
            Real-time monitoring and analysis of physical and chemical oceanographic parameters
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh Data
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Filter Controls */}
      <Card className="bg-card/60 backdrop-blur-sm border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-primary" />
            <span>Data Filters</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Label>Monitoring Station</Label>
              <Select value={selectedStation} onValueChange={setSelectedStation}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {stations.map((station) => (
                    <SelectItem key={station.id} value={station.id}>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{station.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Time Range</Label>
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6h">Last 6 Hours</SelectItem>
                  <SelectItem value="24h">Last 24 Hours</SelectItem>
                  <SelectItem value="7d">Last 7 Days</SelectItem>
                  <SelectItem value="30d">Last 30 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Parameter</Label>
              <Select value={selectedParameter} onValueChange={setSelectedParameter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {parameters.map((param) => (
                    <SelectItem key={param.id} value={param.id}>
                      <div className="flex items-center space-x-2">
                        <param.icon className="w-4 h-4" />
                        <span>{param.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>
                Depth Range (m): {depthRange[0]} - {depthRange[1]}
              </Label>
              <Slider value={depthRange} onValueChange={setDepthRange} max={200} min={0} step={10} className="w-full" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="timeseries" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-sm">
          <TabsTrigger value="timeseries">Time Series</TabsTrigger>
          <TabsTrigger value="profiles">Depth Profiles</TabsTrigger>
          <TabsTrigger value="correlation">Correlations</TabsTrigger>
          <TabsTrigger value="spatial">Spatial View</TabsTrigger>
        </TabsList>

        {/* Time Series Tab */}
        <TabsContent value="timeseries" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Temperature Chart */}
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Thermometer className="w-5 h-5 text-red-500" />
                  <span>Temperature Profile</span>
                </CardTitle>
                <CardDescription>Multi-depth temperature measurements over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={temperatureData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="surface" stroke="#ef4444" strokeWidth={2} name="Surface" />
                    <Line type="monotone" dataKey="depth10" stroke="#f97316" strokeWidth={2} name="10m" />
                    <Line type="monotone" dataKey="depth50" stroke="#eab308" strokeWidth={2} name="50m" />
                    <Line type="monotone" dataKey="depth100" stroke="#84cc16" strokeWidth={2} name="100m" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Salinity Chart */}
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Droplets className="w-5 h-5 text-blue-500" />
                  <span>Salinity Profile</span>
                </CardTitle>
                <CardDescription>Salinity variations across different depths</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={salinityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="surface"
                      stackId="1"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                      name="Surface"
                    />
                    <Area
                      type="monotone"
                      dataKey="depth10"
                      stackId="2"
                      stroke="#1d4ed8"
                      fill="#1d4ed8"
                      fillOpacity={0.6}
                      name="10m"
                    />
                    <Area
                      type="monotone"
                      dataKey="depth50"
                      stackId="3"
                      stroke="#1e40af"
                      fill="#1e40af"
                      fillOpacity={0.6}
                      name="50m"
                    />
                    <Area
                      type="monotone"
                      dataKey="depth100"
                      stackId="4"
                      stroke="#1e3a8a"
                      fill="#1e3a8a"
                      fillOpacity={0.6}
                      name="100m"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Current Speed Chart */}
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Wind className="w-5 h-5 text-green-500" />
                  <span>Current Speed & Direction</span>
                </CardTitle>
                <CardDescription>Ocean current measurements and flow patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={currentData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="speed" fill="#10b981" name="Speed (m/s)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Real-time Metrics */}
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 text-primary" />
                  <span>Current Conditions</span>
                </CardTitle>
                <CardDescription>Latest measurements from selected station</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {parameters.map((param) => (
                    <div key={param.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: param.color + "20" }}
                        >
                          <param.icon className="w-4 h-4" style={{ color: param.color }} />
                        </div>
                        <span className="font-medium">{param.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">
                          {param.id === "temperature" && "30.2"}
                          {param.id === "salinity" && "35.0"}
                          {param.id === "current" && "2.1"}
                          {param.id === "ph" && "8.1"}
                          <span className="text-sm text-muted-foreground ml-1">{param.unit}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          +0.3
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Depth Profiles Tab */}
        <TabsContent value="profiles" className="space-y-6">
          <Card className="bg-card/60 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle>Vertical Water Column Profiles</CardTitle>
              <CardDescription>Parameter variations with depth at selected station</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={500}>
                <LineChart
                  data={depthProfileData}
                  layout="horizontal"
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                  <YAxis type="number" dataKey="depth" stroke="hsl(var(--muted-foreground))" reversed />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="temperature"
                    stroke="#ef4444"
                    strokeWidth={3}
                    name="Temperature (°C)"
                  />
                  <Line type="monotone" dataKey="salinity" stroke="#3b82f6" strokeWidth={3} name="Salinity (PSU)" />
                  <Line type="monotone" dataKey="oxygen" stroke="#10b981" strokeWidth={3} name="Dissolved O₂ (mg/L)" />
                  <Line type="monotone" dataKey="ph" stroke="#f59e0b" strokeWidth={3} name="pH" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Correlation Tab */}
        <TabsContent value="correlation" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Temperature vs Salinity</CardTitle>
                <CardDescription>T-S diagram showing water mass characteristics</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart data={correlationData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="temperature" stroke="hsl(var(--muted-foreground))" name="Temperature" unit="°C" />
                    <YAxis dataKey="salinity" stroke="hsl(var(--muted-foreground))" name="Salinity" unit="PSU" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Scatter dataKey="salinity" fill="hsl(var(--primary))" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>pH vs Dissolved Oxygen</CardTitle>
                <CardDescription>Chemical parameter relationships</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart data={correlationData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="ph" stroke="hsl(var(--muted-foreground))" name="pH" />
                    <YAxis dataKey="oxygen" stroke="hsl(var(--muted-foreground))" name="Dissolved O₂" unit="mg/L" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Scatter dataKey="oxygen" fill="hsl(var(--accent))" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Spatial View Tab */}
        <TabsContent value="spatial" className="space-y-6">
          <Card className="bg-card/60 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Monitoring Stations</span>
              </CardTitle>
              <CardDescription>Geographic distribution of oceanographic monitoring stations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stations.map((station, index) => (
                  <div
                    key={station.id}
                    className={`p-4 rounded-lg border transition-all duration-200 cursor-pointer ${
                      selectedStation === station.id
                        ? "bg-primary/20 border-primary"
                        : "bg-muted/20 border-border hover:bg-muted/30"
                    }`}
                    onClick={() => setSelectedStation(station.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{station.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {station.lat}, {station.lon}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={selectedStation === station.id ? "default" : "outline"}>
                          {selectedStation === station.id ? "Active" : "Available"}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          Last update: {index === 0 ? "2 min ago" : index === 1 ? "5 min ago" : "8 min ago"}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
