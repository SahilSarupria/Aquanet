"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
} from "recharts"
import {
  Search,
  MapPin,
  TrendingUp,
  TrendingDown,
  Ruler,
  Weight,
  Eye,
  Download,
  BookOpen,
  Globe,
  Camera,
} from "lucide-react"

// Mock data for fish species
const fishSpecies = [
  {
    id: 1,
    name: "Pomfret",
    scientificName: "Pampus argenteus",
    family: "Stromateidae",
    status: "Stable",
    abundance: 85,
    region: "Arabian Sea",
    depth: "20-100m",
    length: "25-40cm",
    weight: "0.5-2kg",
    image: "/silver-pomfret.png",
    trend: "stable",
    lastSeen: "2024-01-15",
  },
  {
    id: 2,
    name: "Kingfish",
    scientificName: "Scomberomorus commerson",
    family: "Scombridae",
    status: "Declining",
    abundance: 62,
    region: "Bay of Bengal",
    depth: "10-200m",
    length: "50-150cm",
    weight: "2-45kg",
    image: "/kingfish-mackerel.jpg",
    trend: "declining",
    lastSeen: "2024-01-14",
  },
  {
    id: 3,
    name: "Tuna",
    scientificName: "Thunnus albacares",
    family: "Scombridae",
    status: "Stable",
    abundance: 78,
    region: "Indian Ocean",
    depth: "0-250m",
    length: "100-200cm",
    weight: "40-200kg",
    image: "images/product1.png",
    trend: "increasing",
    lastSeen: "2024-01-16",
  },
  {
    id: 4,
    name: "Sardine",
    scientificName: "Sardinella longiceps",
    family: "Clupeidae",
    status: "Abundant",
    abundance: 92,
    region: "West Coast",
    depth: "0-50m",
    length: "15-23cm",
    weight: "0.05-0.15kg",
    image: "/indian-oil-sardine-fish.jpg",
    trend: "stable",
    lastSeen: "2024-01-16",
  },
  {
    id: 5,
    name: "Snapper",
    scientificName: "Lutjanus argentimaculatus",
    family: "Lutjanidae",
    status: "Vulnerable",
    abundance: 45,
    region: "Coastal Waters",
    depth: "10-120m",
    length: "30-120cm",
    weight: "1-25kg",
    image: "/mangrove-red-snapper-fish.jpg",
    trend: "declining",
    lastSeen: "2024-01-13",
  },
  {
    id: 6,
    name: "Mackerel",
    scientificName: "Rastrelliger kanagurta",
    family: "Scombridae",
    status: "Stable",
    abundance: 88,
    region: "Arabian Sea",
    depth: "0-200m",
    length: "20-35cm",
    weight: "0.2-0.8kg",
    image: "/indian-mackerel-fish.jpg",
    trend: "stable",
    lastSeen: "2024-01-15",
  },
]

const abundanceData = [
  { month: "Jan", pomfret: 85, kingfish: 62, tuna: 78, sardine: 92, snapper: 45, mackerel: 88 },
  { month: "Feb", pomfret: 82, kingfish: 58, tuna: 81, sardine: 89, snapper: 42, mackerel: 85 },
  { month: "Mar", pomfret: 87, kingfish: 55, tuna: 85, sardine: 94, snapper: 38, mackerel: 90 },
  { month: "Apr", pomfret: 89, kingfish: 52, tuna: 88, sardine: 96, snapper: 35, mackerel: 92 },
  { month: "May", pomfret: 85, kingfish: 48, tuna: 82, sardine: 91, snapper: 32, mackerel: 87 },
  { month: "Jun", pomfret: 83, kingfish: 45, tuna: 79, sardine: 88, snapper: 29, mackerel: 84 },
]

const regionDistribution = [
  { name: "Arabian Sea", value: 35, color: "#3b82f6" },
  { name: "Bay of Bengal", value: 28, color: "#10b981" },
  { name: "Indian Ocean", value: 22, color: "#f59e0b" },
  { name: "Coastal Waters", value: 15, color: "#ef4444" },
]

const depthDistribution = [
  { depth: "0-50m", species: 45, biomass: 2800 },
  { depth: "50-100m", species: 38, biomass: 2200 },
  { depth: "100-200m", species: 29, biomass: 1600 },
  { depth: "200m+", species: 18, biomass: 900 },
]

export default function BiodiversityModule() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFamily, setSelectedFamily] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [viewMode, setViewMode] = useState("grid")

  const filteredSpecies = fishSpecies.filter((species) => {
    const matchesSearch =
      species.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      species.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFamily = selectedFamily === "all" || species.family === selectedFamily
    const matchesStatus = selectedStatus === "all" || species.status === selectedStatus
    const matchesRegion = selectedRegion === "all" || species.region === selectedRegion

    return matchesSearch && matchesFamily && matchesStatus && matchesRegion
  })

  const families = [...new Set(fishSpecies.map((s) => s.family))]
  const statuses = [...new Set(fishSpecies.map((s) => s.status))]
  const regions = [...new Set(fishSpecies.map((s) => s.region))]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Biodiversity & Fish Database</h2>
          <p className="text-muted-foreground">
            Comprehensive species directory with abundance trends and distribution analysis
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
          <Button variant="outline" size="sm">
            <Camera className="w-4 h-4 mr-2" />
            Field Guide
          </Button>
        </div>
      </div>

      <Tabs defaultValue="species" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-sm">
          <TabsTrigger value="species">Species Directory</TabsTrigger>
          <TabsTrigger value="abundance">Abundance Trends</TabsTrigger>
          <TabsTrigger value="distribution">Distribution Maps</TabsTrigger>
          <TabsTrigger value="analytics">Life History</TabsTrigger>
        </TabsList>

        {/* Species Directory Tab */}
        <TabsContent value="species" className="space-y-6">
          {/* Search and Filters */}
          <Card className="bg-card/60 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="w-5 h-5 text-primary" />
                <span>Search & Filter Species</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="space-y-2">
                  <Label>Search Species</Label>
                  <Input
                    placeholder="Search by name or scientific name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Family</Label>
                  <Select value={selectedFamily} onValueChange={setSelectedFamily}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Families</SelectItem>
                      {families.map((family) => (
                        <SelectItem key={family} value={family}>
                          {family}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Conservation Status</Label>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Region</Label>
                  <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Regions</SelectItem>
                      {regions.map((region) => (
                        <SelectItem key={region} value={region}>
                          {region}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>View Mode</Label>
                  <Select value={viewMode} onValueChange={setViewMode}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="grid">Grid View</SelectItem>
                      <SelectItem value="list">List View</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Species Results */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredSpecies.length} of {fishSpecies.length} species
            </p>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">{filteredSpecies.filter((s) => s.status === "Abundant").length} Abundant</Badge>
              <Badge variant="outline">{filteredSpecies.filter((s) => s.status === "Stable").length} Stable</Badge>
              <Badge variant="outline">
                {filteredSpecies.filter((s) => s.status === "Declining").length} Declining
              </Badge>
              <Badge variant="outline">
                {filteredSpecies.filter((s) => s.status === "Vulnerable").length} Vulnerable
              </Badge>
            </div>
          </div>

          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSpecies.map((species) => (
                <Card
                  key={species.id}
                  className="bg-card/60 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-300 group"
                >
                  <CardHeader className="pb-3">
                    <div className="aspect-video bg-muted/20 rounded-lg mb-3 overflow-hidden">
                      <img
                        src={species.image || "/placeholder.svg"}
                        alt={species.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg text-foreground">{species.name}</CardTitle>
                        <CardDescription className="italic text-muted-foreground">
                          {species.scientificName}
                        </CardDescription>
                      </div>
                      <Badge
                        variant={
                          species.status === "Abundant"
                            ? "default"
                            : species.status === "Stable"
                              ? "secondary"
                              : species.status === "Declining"
                                ? "destructive"
                                : "outline"
                        }
                        className="text-xs"
                      >
                        {species.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Abundance Index</span>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{species.abundance}%</span>
                          {species.trend === "increasing" && <TrendingUp className="w-3 h-3 text-green-500" />}
                          {species.trend === "declining" && <TrendingDown className="w-3 h-3 text-red-500" />}
                          {species.trend === "stable" && <div className="w-3 h-0.5 bg-yellow-500 rounded" />}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-muted-foreground">Family:</span>
                          <p className="font-medium">{species.family}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Region:</span>
                          <p className="font-medium">{species.region}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Depth:</span>
                          <p className="font-medium">{species.depth}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Size:</span>
                          <p className="font-medium">{species.length}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <Badge variant="outline" className="text-xs">
                          <Eye className="w-3 h-3 mr-1" />
                          {species.lastSeen}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-primary hover:text-primary-foreground hover:bg-primary"
                        >
                          <BookOpen className="w-4 h-4 mr-1" />
                          Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardContent className="p-0">
                <div className="divide-y divide-border/50">
                  {filteredSpecies.map((species) => (
                    <div key={species.id} className="p-4 hover:bg-muted/20 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-muted/20 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={species.image || "/placeholder.svg"}
                            alt={species.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold text-foreground">{species.name}</h4>
                              <p className="text-sm italic text-muted-foreground">{species.scientificName}</p>
                              <p className="text-xs text-muted-foreground">{species.family}</p>
                            </div>
                            <Badge
                              variant={
                                species.status === "Abundant"
                                  ? "default"
                                  : species.status === "Stable"
                                    ? "secondary"
                                    : species.status === "Declining"
                                      ? "destructive"
                                      : "outline"
                              }
                            >
                              {species.status}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-6 mt-2 text-xs text-muted-foreground">
                            <span>
                              <MapPin className="w-3 h-3 inline mr-1" />
                              {species.region}
                            </span>
                            <span>
                              <Ruler className="w-3 h-3 inline mr-1" />
                              {species.length}
                            </span>
                            <span>
                              <Weight className="w-3 h-3 inline mr-1" />
                              {species.weight}
                            </span>
                            <span>Abundance: {species.abundance}%</span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <BookOpen className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Abundance Trends Tab */}
        <TabsContent value="abundance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Species Abundance Trends</CardTitle>
                <CardDescription>Monthly abundance index for key species</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={abundanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="pomfret" stroke="#3b82f6" strokeWidth={2} name="Pomfret" />
                    <Line type="monotone" dataKey="kingfish" stroke="#ef4444" strokeWidth={2} name="Kingfish" />
                    <Line type="monotone" dataKey="tuna" stroke="#10b981" strokeWidth={2} name="Tuna" />
                    <Line type="monotone" dataKey="sardine" stroke="#f59e0b" strokeWidth={2} name="Sardine" />
                    <Line type="monotone" dataKey="snapper" stroke="#8b5cf6" strokeWidth={2} name="Snapper" />
                    <Line type="monotone" dataKey="mackerel" stroke="#06b6d4" strokeWidth={2} name="Mackerel" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Regional Distribution</CardTitle>
                <CardDescription>Species distribution across marine regions</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <Pie
                      data={regionDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {regionDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Depth Distribution</CardTitle>
                <CardDescription>Species count and biomass by depth zones</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={depthDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="depth" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="species" fill="hsl(var(--primary))" name="Species Count" />
                    <Bar dataKey="biomass" fill="hsl(var(--accent))" name="Biomass (kg)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Conservation Status Summary</CardTitle>
                <CardDescription>Current conservation status of catalogued species</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {statuses.map((status) => {
                    const count = fishSpecies.filter((s) => s.status === status).length
                    const percentage = (count / fishSpecies.length) * 100
                    return (
                      <div key={status} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">{status}</span>
                          <span className="text-sm text-muted-foreground">
                            {count} species ({percentage.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="w-full bg-muted/20 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              status === "Abundant"
                                ? "bg-green-500"
                                : status === "Stable"
                                  ? "bg-blue-500"
                                  : status === "Declining"
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                            }`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Distribution Maps Tab */}
        <TabsContent value="distribution" className="space-y-6">
          <Card className="bg-card/60 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-primary" />
                <span>Species Distribution Maps</span>
              </CardTitle>
              <CardDescription>Interactive maps showing species occurrence and density</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Select defaultValue="all-species">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-species">All Species</SelectItem>
                      {fishSpecies.map((species) => (
                        <SelectItem key={species.id} value={species.id.toString()}>
                          {species.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select defaultValue="density">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="density">Population Density</SelectItem>
                      <SelectItem value="occurrence">Occurrence Points</SelectItem>
                      <SelectItem value="migration">Migration Routes</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select defaultValue="current">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="current">Current Year</SelectItem>
                      <SelectItem value="5year">5-Year Average</SelectItem>
                      <SelectItem value="historical">Historical Data</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Map Placeholder */}
                <div className="aspect-video bg-muted/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Globe className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">Interactive Distribution Map</h3>
                    <p className="text-muted-foreground mb-4">
                      This would display an interactive map showing species distribution across the Indian EEZ
                    </p>
                    <div className="flex items-center justify-center space-x-4">
                      <Badge variant="outline">156K observation points</Badge>
                      <Badge variant="outline">12 marine regions</Badge>
                      <Badge variant="outline">Real-time updates</Badge>
                    </div>
                  </div>
                </div>

                {/* Map Legend */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <span className="text-sm">High Density</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Medium Density</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                    <span className="text-sm">Low Density</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-500 rounded-full"></div>
                    <span className="text-sm">No Data</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Life History Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Length-Weight Relationships</CardTitle>
                <CardDescription>Morphometric analysis of fish species</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart data={fishSpecies}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="length"
                      stroke="hsl(var(--muted-foreground))"
                      name="Length"
                      type="number"
                      domain={[0, 200]}
                    />
                    <YAxis
                      dataKey="weight"
                      stroke="hsl(var(--muted-foreground))"
                      name="Weight"
                      type="number"
                      domain={[0, 200]}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Scatter dataKey="weight" fill="hsl(var(--primary))" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Ecomorphology Traits</CardTitle>
                <CardDescription>Functional morphology and ecological adaptations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Body Shape</Label>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Fusiform</span>
                          <span>45%</span>
                        </div>
                        <div className="w-full bg-muted/20 rounded-full h-1.5">
                          <div className="bg-primary h-1.5 rounded-full" style={{ width: "45%" }} />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Compressed</span>
                          <span>35%</span>
                        </div>
                        <div className="w-full bg-muted/20 rounded-full h-1.5">
                          <div className="bg-accent h-1.5 rounded-full" style={{ width: "35%" }} />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Elongated</span>
                          <span>20%</span>
                        </div>
                        <div className="w-full bg-muted/20 rounded-full h-1.5">
                          <div className="bg-chart-3 h-1.5 rounded-full" style={{ width: "20%" }} />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Feeding Type</Label>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Piscivorous</span>
                          <span>40%</span>
                        </div>
                        <div className="w-full bg-muted/20 rounded-full h-1.5">
                          <div className="bg-primary h-1.5 rounded-full" style={{ width: "40%" }} />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Planktivorous</span>
                          <span>35%</span>
                        </div>
                        <div className="w-full bg-muted/20 rounded-full h-1.5">
                          <div className="bg-accent h-1.5 rounded-full" style={{ width: "35%" }} />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Omnivorous</span>
                          <span>25%</span>
                        </div>
                        <div className="w-full bg-muted/20 rounded-full h-1.5">
                          <div className="bg-chart-3 h-1.5 rounded-full" style={{ width: "25%" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
