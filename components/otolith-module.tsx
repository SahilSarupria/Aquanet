"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import {
  Activity,
  Filter,
  Upload,
  Download,
  Ruler,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Move,
  Target,
  Microscope,
  Calculator,
  FileImage,
  Compass,
} from "lucide-react"

// Mock data for otolith samples
const otolithSamples = [
  {
    id: "OTO001",
    species: "Pomfret",
    scientificName: "Pampus argenteus",
    length: 12.5,
    width: 8.3,
    area: 78.2,
    perimeter: 34.6,
    circularity: 0.82,
    rectangularity: 0.75,
    ellipticity: 0.68,
    age: 3,
    location: "Arabian Sea",
    date: "2024-01-15",
    image: "/placeholder.svg?key=otolith1",
    confidence: 94,
    status: "analyzed",
  },
  {
    id: "OTO002",
    species: "Kingfish",
    scientificName: "Scomberomorus commerson",
    length: 18.2,
    width: 11.7,
    area: 156.8,
    perimeter: 52.3,
    circularity: 0.71,
    rectangularity: 0.68,
    ellipticity: 0.72,
    age: 5,
    location: "Bay of Bengal",
    date: "2024-01-14",
    image: "/placeholder.svg?key=otolith2",
    confidence: 89,
    status: "analyzed",
  },
  {
    id: "OTO003",
    species: "Tuna",
    scientificName: "Thunnus albacares",
    length: 24.8,
    width: 16.2,
    area: 298.4,
    perimeter: 78.9,
    circularity: 0.76,
    rectangularity: 0.72,
    ellipticity: 0.65,
    age: 7,
    location: "Indian Ocean",
    date: "2024-01-16",
    image: "/placeholder.svg?key=otolith3",
    confidence: 96,
    status: "analyzed",
  },
  {
    id: "OTO004",
    species: "Sardine",
    scientificName: "Sardinella longiceps",
    length: 6.8,
    width: 4.2,
    area: 21.3,
    perimeter: 18.7,
    circularity: 0.85,
    rectangularity: 0.78,
    ellipticity: 0.62,
    age: 2,
    location: "West Coast",
    date: "2024-01-13",
    image: "/placeholder.svg?key=otolith4",
    confidence: 91,
    status: "processing",
  },
]

const morphometricData = [
  { parameter: "Length", pomfret: 12.5, kingfish: 18.2, tuna: 24.8, sardine: 6.8 },
  { parameter: "Width", pomfret: 8.3, kingfish: 11.7, tuna: 16.2, sardine: 4.2 },
  { parameter: "Area", pomfret: 78.2, kingfish: 156.8, tuna: 298.4, sardine: 21.3 },
  { parameter: "Perimeter", pomfret: 34.6, kingfish: 52.3, tuna: 78.9, sardine: 18.7 },
]

const shapeDescriptors = [
  { species: "Pomfret", circularity: 0.82, rectangularity: 0.75, ellipticity: 0.68, aspect: 1.51 },
  { species: "Kingfish", circularity: 0.71, rectangularity: 0.68, ellipticity: 0.72, aspect: 1.56 },
  { species: "Tuna", circularity: 0.76, rectangularity: 0.72, ellipticity: 0.65, aspect: 1.53 },
  { species: "Sardine", circularity: 0.85, rectangularity: 0.78, ellipticity: 0.62, aspect: 1.62 },
]

const ageDistribution = [
  { age: 1, count: 45 },
  { age: 2, count: 78 },
  { age: 3, count: 92 },
  { age: 4, count: 67 },
  { age: 5, count: 54 },
  { age: 6, count: 38 },
  { age: 7, count: 23 },
  { age: 8, count: 12 },
]

export default function OtolithModule() {
  const [selectedSample, setSelectedSample] = useState(otolithSamples[0])
  const [analysisMode, setAnalysisMode] = useState("morphometric")
  const [zoomLevel, setZoomLevel] = useState([100])
  const [measurementTool, setMeasurementTool] = useState("length")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredSamples = otolithSamples.filter(
    (sample) =>
      sample.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sample.species.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Otolith Analysis Module</h2>
          <p className="text-muted-foreground">
            Advanced morphometric analysis and age determination from fish ear bones
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Upload Images
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Results
          </Button>
        </div>
      </div>

      <Tabs defaultValue="analysis" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-sm">
          <TabsTrigger value="analysis">Shape Analysis</TabsTrigger>
          <TabsTrigger value="morphometric">Morphometric Data</TabsTrigger>
          <TabsTrigger value="classification">Classification</TabsTrigger>
          <TabsTrigger value="database">Sample Database</TabsTrigger>
        </TabsList>

        {/* Shape Analysis Tab */}
        <TabsContent value="analysis" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Image Viewer */}
            <div className="lg:col-span-2">
              <Card className="bg-card/60 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <Microscope className="w-5 h-5 text-primary" />
                      <span>Otolith Image Analysis</span>
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{selectedSample.id}</Badge>
                      <Badge variant={selectedSample.status === "analyzed" ? "default" : "secondary"}>
                        {selectedSample.status}
                      </Badge>
                    </div>
                  </div>
                  <CardDescription>
                    {selectedSample.species} ({selectedSample.scientificName})
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Image Display */}
                    <div className="aspect-video bg-muted/20 rounded-lg flex items-center justify-center relative overflow-hidden">
                      <img
                        src={selectedSample.image || "/placeholder.svg"}
                        alt={`Otolith ${selectedSample.id}`}
                        className="max-w-full max-h-full object-contain"
                        style={{ transform: `scale(${zoomLevel[0] / 100})` }}
                      />
                      <div className="absolute top-4 left-4 bg-black/50 text-white px-2 py-1 rounded text-xs">
                        Scale: 1mm = 50px
                      </div>
                    </div>

                    {/* Image Controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <ZoomIn className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <ZoomOut className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Move className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <RotateCcw className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Label className="text-sm">Zoom:</Label>
                        <Slider
                          value={zoomLevel}
                          onValueChange={setZoomLevel}
                          max={300}
                          min={50}
                          step={10}
                          className="w-24"
                        />
                        <span className="text-sm text-muted-foreground">{zoomLevel[0]}%</span>
                      </div>
                    </div>

                    {/* Measurement Tools */}
                    <div className="grid grid-cols-4 gap-2">
                      <Button
                        variant={measurementTool === "length" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setMeasurementTool("length")}
                      >
                        <Ruler className="w-4 h-4 mr-1" />
                        Length
                      </Button>
                      <Button
                        variant={measurementTool === "area" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setMeasurementTool("area")}
                      >
                        <Target className="w-4 h-4 mr-1" />
                        Area
                      </Button>
                      <Button
                        variant={measurementTool === "perimeter" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setMeasurementTool("perimeter")}
                      >
                        <Compass className="w-4 h-4 mr-1" />
                        Perimeter
                      </Button>
                      <Button
                        variant={measurementTool === "angle" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setMeasurementTool("angle")}
                      >
                        <Calculator className="w-4 h-4 mr-1" />
                        Angle
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sample Info & Measurements */}
            <div className="space-y-6">
              {/* Sample Selection */}
              <Card className="bg-card/60 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Sample Selection</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Search Samples</Label>
                      <Input
                        placeholder="Search by ID or species..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {filteredSamples.map((sample) => (
                        <div
                          key={sample.id}
                          className={`p-3 rounded-lg border cursor-pointer transition-all ${
                            selectedSample.id === sample.id
                              ? "bg-primary/20 border-primary"
                              : "bg-muted/20 border-border hover:bg-muted/30"
                          }`}
                          onClick={() => setSelectedSample(sample)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-sm">{sample.id}</p>
                              <p className="text-xs text-muted-foreground">{sample.species}</p>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              Age {sample.age}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Measurements */}
              <Card className="bg-card/60 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Morphometric Measurements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs text-muted-foreground">Length (mm)</Label>
                        <p className="text-lg font-bold">{selectedSample.length}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Width (mm)</Label>
                        <p className="text-lg font-bold">{selectedSample.width}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Area (mm²)</Label>
                        <p className="text-lg font-bold">{selectedSample.area}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Perimeter (mm)</Label>
                        <p className="text-lg font-bold">{selectedSample.perimeter}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Circularity</span>
                          <span>{selectedSample.circularity}</span>
                        </div>
                        <Progress value={selectedSample.circularity * 100} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Rectangularity</span>
                          <span>{selectedSample.rectangularity}</span>
                        </div>
                        <Progress value={selectedSample.rectangularity * 100} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Ellipticity</span>
                          <span>{selectedSample.ellipticity}</span>
                        </div>
                        <Progress value={selectedSample.ellipticity * 100} className="h-2" />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border/50">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-xs text-muted-foreground">Estimated Age</Label>
                          <p className="text-xl font-bold text-primary">{selectedSample.age} years</p>
                        </div>
                        <div className="text-right">
                          <Label className="text-xs text-muted-foreground">Confidence</Label>
                          <p className="text-lg font-bold">{selectedSample.confidence}%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Morphometric Data Tab */}
        <TabsContent value="morphometric" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Morphometric Comparison</CardTitle>
                <CardDescription>Comparative analysis of otolith measurements across species</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={morphometricData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="parameter" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="pomfret" fill="#3b82f6" name="Pomfret" />
                    <Bar dataKey="kingfish" fill="#ef4444" name="Kingfish" />
                    <Bar dataKey="tuna" fill="#10b981" name="Tuna" />
                    <Bar dataKey="sardine" fill="#f59e0b" name="Sardine" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Shape Descriptors</CardTitle>
                <CardDescription>Radar chart showing shape characteristics by species</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <RadarChart data={shapeDescriptors}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis dataKey="species" tick={{ fontSize: 12 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 1]} tick={{ fontSize: 10 }} />
                    <Radar name="Circularity" dataKey="circularity" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                    <Radar
                      name="Rectangularity"
                      dataKey="rectangularity"
                      stroke="#ef4444"
                      fill="#ef4444"
                      fillOpacity={0.3}
                    />
                    <Radar name="Ellipticity" dataKey="ellipticity" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Age Distribution</CardTitle>
                <CardDescription>Age frequency distribution from otolith analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={ageDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="age" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="count" fill="hsl(var(--primary))" name="Sample Count" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Length-Age Relationship</CardTitle>
                <CardDescription>Correlation between otolith length and fish age</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart data={otolithSamples}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="length" stroke="hsl(var(--muted-foreground))" name="Length (mm)" />
                    <YAxis dataKey="age" stroke="hsl(var(--muted-foreground))" name="Age (years)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Scatter dataKey="age" fill="hsl(var(--accent))" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Classification Tab */}
        <TabsContent value="classification" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-primary" />
                  <span>Automated Classification</span>
                </CardTitle>
                <CardDescription>AI-powered species identification from otolith morphology</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-muted/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <FileImage className="w-16 h-16 text-muted-foreground" />
                    </div>
                    <Button className="mb-4">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Otolith Image
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      Upload a high-resolution otolith image for automated species classification
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Classification Results</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                        <div>
                          <p className="font-medium">Pomfret</p>
                          <p className="text-sm text-muted-foreground">Pampus argenteus</p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">94%</Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                        <div>
                          <p className="font-medium">Kingfish</p>
                          <p className="text-sm text-muted-foreground">Scomberomorus commerson</p>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline">6%</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Model Confidence</span>
                      <span className="text-sm">94.2%</span>
                    </div>
                    <Progress value={94.2} className="h-2 mt-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Classification Performance</CardTitle>
                <CardDescription>Model accuracy and validation metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-muted/20 rounded-lg">
                      <p className="text-2xl font-bold text-primary">94.8%</p>
                      <p className="text-sm text-muted-foreground">Overall Accuracy</p>
                    </div>
                    <div className="text-center p-4 bg-muted/20 rounded-lg">
                      <p className="text-2xl font-bold text-accent">92.3%</p>
                      <p className="text-sm text-muted-foreground">Precision</p>
                    </div>
                    <div className="text-center p-4 bg-muted/20 rounded-lg">
                      <p className="text-2xl font-bold text-chart-3">91.7%</p>
                      <p className="text-sm text-muted-foreground">Recall</p>
                    </div>
                    <div className="text-center p-4 bg-muted/20 rounded-lg">
                      <p className="text-2xl font-bold text-chart-4">92.0%</p>
                      <p className="text-sm text-muted-foreground">F1-Score</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Species-wise Accuracy</h4>
                    <div className="space-y-3">
                      {["Pomfret", "Kingfish", "Tuna", "Sardine"].map((species, index) => {
                        const accuracy = [96, 89, 94, 91][index]
                        return (
                          <div key={species} className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>{species}</span>
                              <span>{accuracy}%</span>
                            </div>
                            <Progress value={accuracy} className="h-2" />
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <div className="flex items-center justify-between text-sm">
                      <span>Training Samples</span>
                      <span>45,234 images</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Validation Set</span>
                      <span>12,087 images</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Last Updated</span>
                      <span>2024-01-15</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Sample Database Tab */}
        <TabsContent value="database" className="space-y-6">
          <Card className="bg-card/60 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="w-5 h-5 text-primary" />
                <span>Otolith Sample Database</span>
              </CardTitle>
              <CardDescription>Complete repository of analyzed otolith samples</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Search and Filters */}
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <Input placeholder="Search samples..." />
                  </div>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Species</SelectItem>
                      <SelectItem value="pomfret">Pomfret</SelectItem>
                      <SelectItem value="kingfish">Kingfish</SelectItem>
                      <SelectItem value="tuna">Tuna</SelectItem>
                      <SelectItem value="sardine">Sardine</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                  </Button>
                </div>

                {/* Sample Table */}
                <div className="border border-border/50 rounded-lg overflow-hidden">
                  <div className="bg-muted/20 px-4 py-3 border-b border-border/50">
                    <div className="grid grid-cols-8 gap-4 text-sm font-medium">
                      <span>Sample ID</span>
                      <span>Species</span>
                      <span>Length (mm)</span>
                      <span>Width (mm)</span>
                      <span>Area (mm²)</span>
                      <span>Age (years)</span>
                      <span>Location</span>
                      <span>Status</span>
                    </div>
                  </div>
                  <div className="divide-y divide-border/50">
                    {otolithSamples.map((sample) => (
                      <div key={sample.id} className="px-4 py-3 hover:bg-muted/20 transition-colors">
                        <div className="grid grid-cols-8 gap-4 text-sm">
                          <span className="font-medium">{sample.id}</span>
                          <span>{sample.species}</span>
                          <span>{sample.length}</span>
                          <span>{sample.width}</span>
                          <span>{sample.area}</span>
                          <span>{sample.age}</span>
                          <span>{sample.location}</span>
                          <Badge variant={sample.status === "analyzed" ? "default" : "secondary"} className="text-xs">
                            {sample.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-muted/20 rounded-lg">
                    <p className="text-2xl font-bold text-primary">45,234</p>
                    <p className="text-sm text-muted-foreground">Total Samples</p>
                  </div>
                  <div className="text-center p-4 bg-muted/20 rounded-lg">
                    <p className="text-2xl font-bold text-accent">42,891</p>
                    <p className="text-sm text-muted-foreground">Analyzed</p>
                  </div>
                  <div className="text-center p-4 bg-muted/20 rounded-lg">
                    <p className="text-2xl font-bold text-chart-3">2,343</p>
                    <p className="text-sm text-muted-foreground">Processing</p>
                  </div>
                  <div className="text-center p-4 bg-muted/20 rounded-lg">
                    <p className="text-2xl font-bold text-chart-4">156</p>
                    <p className="text-sm text-muted-foreground">Species</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
