"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  TreePine,
  Search,
  ChevronDown,
  ChevronRight,
  Database,
  BookOpen,
  Target,
  Eye,
  Download,
  Upload,
  Microscope,
  Camera,
  Award,
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts"

// Mock taxonomic hierarchy data
const taxonomicHierarchy = {
  kingdom: "Animalia",
  phylum: "Chordata",
  class: "Actinopterygii",
  orders: [
    {
      name: "Perciformes",
      families: [
        {
          name: "Scombridae",
          genera: [
            {
              name: "Scomberomorus",
              species: [
                { name: "commerson", common: "Kingfish", count: 1247 },
                { name: "guttatus", common: "Indo-Pacific King Mackerel", count: 892 },
              ],
            },
            {
              name: "Thunnus",
              species: [
                { name: "albacares", common: "Yellowfin Tuna", count: 2156 },
                { name: "obesus", common: "Bigeye Tuna", count: 1834 },
              ],
            },
          ],
        },
        {
          name: "Lutjanidae",
          genera: [
            {
              name: "Lutjanus",
              species: [
                { name: "argentimaculatus", common: "Mangrove Red Snapper", count: 967 },
                { name: "johnii", common: "John's Snapper", count: 743 },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "Clupeiformes",
      families: [
        {
          name: "Clupeidae",
          genera: [
            {
              name: "Sardinella",
              species: [
                { name: "longiceps", common: "Indian Oil Sardine", count: 3421 },
                { name: "gibbosa", common: "Goldstripe Sardinella", count: 2876 },
              ],
            },
          ],
        },
      ],
    },
  ],
}

const classificationResults = [
  {
    id: "SPEC001",
    image: "/placeholder.svg?key=fish1",
    inputMethod: "Image Upload",
    results: [
      { species: "Scomberomorus commerson", common: "Kingfish", confidence: 94.2, family: "Scombridae" },
      {
        species: "Scomberomorus guttatus",
        common: "Indo-Pacific King Mackerel",
        confidence: 5.1,
        family: "Scombridae",
      },
      { species: "Thunnus albacares", common: "Yellowfin Tuna", confidence: 0.7, family: "Scombridae" },
    ],
    status: "completed",
    timestamp: "2024-01-16 14:30",
  },
  {
    id: "SPEC002",
    image: "/placeholder.svg?key=fish2",
    inputMethod: "Morphometric Data",
    results: [
      { species: "Sardinella longiceps", common: "Indian Oil Sardine", confidence: 89.7, family: "Clupeidae" },
      { species: "Sardinella gibbosa", common: "Goldstripe Sardinella", confidence: 8.9, family: "Clupeidae" },
      { species: "Stolephorus indicus", common: "Indian Anchovy", confidence: 1.4, family: "Engraulidae" },
    ],
    status: "completed",
    timestamp: "2024-01-16 13:45",
  },
]

const taxonomicStats = [
  { level: "Orders", count: 12, color: "#3b82f6" },
  { level: "Families", count: 89, color: "#10b981" },
  { level: "Genera", count: 234, color: "#f59e0b" },
  { level: "Species", count: 1567, color: "#ef4444" },
]

const identificationMethods = [
  { method: "Morphological", accuracy: 87.3, samples: 12456 },
  { method: "Molecular", accuracy: 96.8, samples: 8934 },
  { method: "Otolith", accuracy: 91.2, samples: 5678 },
  { method: "Image Recognition", accuracy: 89.5, samples: 15234 },
]

const monthlyClassifications = [
  { month: "Jul", classifications: 1234, verified: 1156 },
  { month: "Aug", classifications: 1456, verified: 1389 },
  { month: "Sep", classifications: 1678, verified: 1598 },
  { month: "Oct", classifications: 1892, verified: 1823 },
  { month: "Nov", classifications: 2134, verified: 2067 },
  { month: "Dec", classifications: 2456, verified: 2398 },
]

export default function TaxonomicModule() {
  const [selectedTaxon, setSelectedTaxon] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [expandedNodes, setExpandedNodes] = useState(new Set(["Perciformes", "Scombridae"]))
  const [classificationMode, setClassificationMode] = useState("image")

  const toggleNode = (nodeName: string) => {
    const newExpanded = new Set(expandedNodes)
    if (newExpanded.has(nodeName)) {
      newExpanded.delete(nodeName)
    } else {
      newExpanded.add(nodeName)
    }
    setExpandedNodes(newExpanded)
  }

  const TaxonomicNode = ({ level, name, children, count, isExpanded, onToggle }: any) => (
    <div className="ml-4">
      <div className="flex items-center space-x-2 py-1 hover:bg-muted/20 rounded px-2 cursor-pointer">
        {children && (
          <Button variant="ghost" size="sm" className="w-4 h-4 p-0" onClick={() => onToggle(name)}>
            {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
          </Button>
        )}
        <span className={`text-sm ${level === "species" ? "italic" : "font-medium"}`}>{name}</span>
        {count && (
          <Badge variant="outline" className="text-xs">
            {count}
          </Badge>
        )}
      </div>
      {children && isExpanded && children}
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Taxonomic Classification Module</h2>
          <p className="text-muted-foreground">
            Hierarchical taxonomy browser and automated species identification system
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Upload Specimen
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Taxonomy
          </Button>
        </div>
      </div>

      <Tabs defaultValue="browser" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-sm">
          <TabsTrigger value="browser">Taxonomy Browser</TabsTrigger>
          <TabsTrigger value="identification">Species ID</TabsTrigger>
          <TabsTrigger value="statistics">Statistics</TabsTrigger>
          <TabsTrigger value="validation">Validation</TabsTrigger>
        </TabsList>

        {/* Taxonomy Browser Tab */}
        <TabsContent value="browser" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Hierarchical Tree */}
            <div className="lg:col-span-2">
              <Card className="bg-card/60 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TreePine className="w-5 h-5 text-primary" />
                    <span>Taxonomic Hierarchy</span>
                  </CardTitle>
                  <CardDescription>Navigate through the taxonomic classification tree</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Search */}
                    <div className="flex items-center space-x-2">
                      <Search className="w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search taxa..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-1"
                      />
                    </div>

                    {/* Tree Structure */}
                    <div className="max-h-96 overflow-y-auto border border-border/50 rounded-lg p-4">
                      <div className="space-y-1">
                        <div className="font-bold text-primary">Kingdom: {taxonomicHierarchy.kingdom}</div>
                        <div className="ml-4 font-semibold">Phylum: {taxonomicHierarchy.phylum}</div>
                        <div className="ml-8 font-semibold">Class: {taxonomicHierarchy.class}</div>

                        {taxonomicHierarchy.orders.map((order) => (
                          <div key={order.name} className="ml-12">
                            <TaxonomicNode
                              level="order"
                              name={`Order: ${order.name}`}
                              isExpanded={expandedNodes.has(order.name)}
                              onToggle={toggleNode}
                              children={
                                <div className="space-y-1">
                                  {order.families.map((family) => (
                                    <TaxonomicNode
                                      key={family.name}
                                      level="family"
                                      name={`Family: ${family.name}`}
                                      isExpanded={expandedNodes.has(family.name)}
                                      onToggle={toggleNode}
                                      children={
                                        <div className="space-y-1">
                                          {family.genera.map((genus) => (
                                            <TaxonomicNode
                                              key={genus.name}
                                              level="genus"
                                              name={`Genus: ${genus.name}`}
                                              isExpanded={expandedNodes.has(genus.name)}
                                              onToggle={toggleNode}
                                              children={
                                                <div className="space-y-1">
                                                  {genus.species.map((species) => (
                                                    <div
                                                      key={species.name}
                                                      className="ml-4 flex items-center justify-between py-1 px-2 hover:bg-primary/20 rounded cursor-pointer"
                                                      onClick={() => setSelectedTaxon(species)}
                                                    >
                                                      <span className="text-sm">
                                                        <span className="italic">
                                                          {genus.name} {species.name}
                                                        </span>
                                                        <span className="ml-2 text-muted-foreground">
                                                          ({species.common})
                                                        </span>
                                                      </span>
                                                      <Badge variant="outline" className="text-xs">
                                                        {species.count}
                                                      </Badge>
                                                    </div>
                                                  ))}
                                                </div>
                                              }
                                            />
                                          ))}
                                        </div>
                                      }
                                    />
                                  ))}
                                </div>
                              }
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Taxon Details */}
            <div className="space-y-6">
              <Card className="bg-card/60 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Taxon Details</CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedTaxon ? (
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium">Scientific Name</Label>
                        <p className="text-lg italic">{selectedTaxon.name}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Common Name</Label>
                        <p className="text-lg">{selectedTaxon.common}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Sample Count</Label>
                        <p className="text-2xl font-bold text-primary">{selectedTaxon.count}</p>
                      </div>
                      <div className="pt-4 border-t border-border/50">
                        <Button className="w-full">
                          <BookOpen className="w-4 h-4 mr-2" />
                          View Full Profile
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Database className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Select a species to view details</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="bg-card/60 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Taxonomy Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {taxonomicStats.map((stat) => (
                      <div key={stat.level} className="flex items-center justify-between">
                        <span className="text-sm">{stat.level}</span>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold">{stat.count}</span>
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stat.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Species Identification Tab */}
        <TabsContent value="identification" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Identification Interface */}
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-primary" />
                  <span>Species Identification</span>
                </CardTitle>
                <CardDescription>Upload images or enter morphometric data for automated identification</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Input Method Selection */}
                  <div className="space-y-2">
                    <Label>Identification Method</Label>
                    <Select value={classificationMode} onValueChange={setClassificationMode}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="image">Image Upload</SelectItem>
                        <SelectItem value="morphometric">Morphometric Data</SelectItem>
                        <SelectItem value="molecular">DNA Sequence</SelectItem>
                        <SelectItem value="otolith">Otolith Analysis</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Upload Area */}
                  <div className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center">
                    <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Upload Specimen Data</h3>
                    <p className="text-muted-foreground mb-4">
                      {classificationMode === "image" && "Drag and drop images or click to browse"}
                      {classificationMode === "morphometric" && "Enter morphometric measurements"}
                      {classificationMode === "molecular" && "Upload DNA sequence files"}
                      {classificationMode === "otolith" && "Upload otolith images"}
                    </p>
                    <Button>
                      <Upload className="w-4 h-4 mr-2" />
                      Choose Files
                    </Button>
                  </div>

                  {/* Processing Status */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Processing Status</span>
                      <span>Ready</span>
                    </div>
                    <Progress value={0} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Classifications */}
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-primary" />
                  <span>Recent Classifications</span>
                </CardTitle>
                <CardDescription>Latest species identification results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {classificationResults.map((result) => (
                    <div key={result.id} className="border border-border/50 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <Badge variant="outline" className="text-xs mb-1">
                            {result.id}
                          </Badge>
                          <p className="text-xs text-muted-foreground">{result.inputMethod}</p>
                        </div>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">{result.status}</Badge>
                      </div>

                      <div className="space-y-2">
                        <div className="text-sm font-medium">Top Match:</div>
                        <div className="flex items-center justify-between p-2 bg-primary/20 rounded">
                          <div>
                            <p className="font-medium text-sm italic">{result.results[0].species}</p>
                            <p className="text-xs text-muted-foreground">{result.results[0].common}</p>
                          </div>
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                            {result.results[0].confidence}%
                          </Badge>
                        </div>

                        <div className="text-xs text-muted-foreground">
                          Alternative matches:{" "}
                          {result.results
                            .slice(1)
                            .map((r) => r.confidence)
                            .join("%, ")}
                          %
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
                        <span className="text-xs text-muted-foreground">{result.timestamp}</span>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-3 h-3 mr-1" />
                          Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Method Comparison */}
          <Card className="bg-card/60 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle>Identification Method Performance</CardTitle>
              <CardDescription>Accuracy comparison across different identification approaches</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={identificationMethods}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="method" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="accuracy" fill="hsl(var(--primary))" name="Accuracy (%)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Statistics Tab */}
        <TabsContent value="statistics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Taxonomic Distribution</CardTitle>
                <CardDescription>Distribution of species across taxonomic levels</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={taxonomicStats}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ level, count }) => `${level}: ${count}`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {taxonomicStats.map((entry, index) => (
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
                <CardTitle>Monthly Classifications</CardTitle>
                <CardDescription>Classification activity and verification rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyClassifications}>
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
                    <Line
                      type="monotone"
                      dataKey="classifications"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      name="Total Classifications"
                    />
                    <Line type="monotone" dataKey="verified" stroke="#10b981" strokeWidth={2} name="Verified" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-border/50 lg:col-span-2">
              <CardHeader>
                <CardTitle>Classification Confidence Distribution</CardTitle>
                <CardDescription>Distribution of confidence scores across all classifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-4">
                  {[
                    { range: "90-100%", count: 12456, color: "bg-green-500" },
                    { range: "80-89%", count: 8934, color: "bg-blue-500" },
                    { range: "70-79%", count: 5678, color: "bg-yellow-500" },
                    { range: "60-69%", count: 2345, color: "bg-orange-500" },
                    { range: "< 60%", count: 1234, color: "bg-red-500" },
                  ].map((item) => (
                    <div key={item.range} className="text-center p-4 bg-muted/20 rounded-lg">
                      <div className={`w-full h-2 ${item.color} rounded mb-2`} />
                      <p className="text-sm font-medium">{item.range}</p>
                      <p className="text-lg font-bold">{item.count.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Validation Tab */}
        <TabsContent value="validation" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Microscope className="w-5 h-5 text-primary" />
                  <span>Expert Validation Queue</span>
                </CardTitle>
                <CardDescription>Classifications pending expert review</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Pending Validation</span>
                    <Badge variant="outline">234 items</Badge>
                  </div>

                  <div className="space-y-3">
                    {[
                      { id: "VAL001", species: "Scomberomorus commerson", confidence: 76.3, priority: "High" },
                      { id: "VAL002", species: "Lutjanus argentimaculatus", confidence: 68.9, priority: "Medium" },
                      { id: "VAL003", species: "Sardinella longiceps", confidence: 82.1, priority: "Low" },
                    ].map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{item.id}</p>
                          <p className="text-xs italic text-muted-foreground">{item.species}</p>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={
                              item.priority === "High"
                                ? "destructive"
                                : item.priority === "Medium"
                                  ? "default"
                                  : "secondary"
                            }
                            className="text-xs mb-1"
                          >
                            {item.priority}
                          </Badge>
                          <p className="text-xs">{item.confidence}%</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full">
                    <Eye className="w-4 h-4 mr-2" />
                    Review Queue
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Validation Metrics</CardTitle>
                <CardDescription>Expert validation performance and accuracy</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-muted/20 rounded-lg">
                      <p className="text-2xl font-bold text-primary">94.7%</p>
                      <p className="text-sm text-muted-foreground">Validation Accuracy</p>
                    </div>
                    <div className="text-center p-4 bg-muted/20 rounded-lg">
                      <p className="text-2xl font-bold text-accent">2.3 days</p>
                      <p className="text-sm text-muted-foreground">Avg. Review Time</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Auto-validated (&gt;95% confidence)</span>
                        <span>67%</span>
                      </div>
                      <Progress value={67} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Expert reviewed</span>
                        <span>28%</span>
                      </div>
                      <Progress value={28} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Pending review</span>
                        <span>5%</span>
                      </div>
                      <Progress value={5} className="h-2" />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <div className="flex items-center justify-between text-sm">
                      <span>Total Validated</span>
                      <span className="font-bold">89,234 specimens</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Active Validators</span>
                      <span className="font-bold">12 experts</span>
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
