"use client"

import { Navigation } from "@/components/navigation"
import { GlassCard } from "@/components/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, TrendingUp, TrendingDown, AlertTriangle, MessageSquare, MapPin, Clock, Hash } from "lucide-react"

const trendingKeywords = [
  {
    keyword: "rip current",
    mentions: 1247,
    sentiment: "negative",
    trend: "+156%",
    locations: ["Malibu", "Santa Monica", "Manhattan Beach"],
  },
  {
    keyword: "high surf",
    mentions: 892,
    sentiment: "neutral",
    trend: "+89%",
    locations: ["Venice", "Redondo", "Hermosa"],
  },
  {
    keyword: "beach closure",
    mentions: 634,
    sentiment: "negative",
    trend: "+234%",
    locations: ["Dockweiler", "El Segundo"],
  },
  {
    keyword: "marine life",
    mentions: 423,
    sentiment: "neutral",
    trend: "+67%",
    locations: ["Palos Verdes", "Long Beach"],
  },
  { keyword: "water quality", mentions: 312, sentiment: "negative", trend: "+45%", locations: ["Santa Monica Bay"] },
  { keyword: "lifeguard warning", mentions: 289, sentiment: "neutral", trend: "+123%", locations: ["All LA Beaches"] },
  { keyword: "storm surge", mentions: 156, sentiment: "negative", trend: "+78%", locations: ["Malibu", "Point Dume"] },
  { keyword: "beach safety", mentions: 134, sentiment: "positive", trend: "+34%", locations: ["Multiple"] },
]

const sentimentData = [
  { time: "6 AM", positive: 12, neutral: 45, negative: 23 },
  { time: "9 AM", positive: 18, neutral: 52, negative: 31 },
  { time: "12 PM", positive: 25, neutral: 67, negative: 45 },
  { time: "3 PM", positive: 22, neutral: 78, negative: 52 },
  { time: "6 PM", positive: 19, neutral: 65, negative: 38 },
  { time: "9 PM", positive: 15, neutral: 43, negative: 28 },
]

const locationHotspots = [
  { location: "Malibu Beach", mentions: 234, alerts: 12, severity: "High" },
  { location: "Santa Monica Pier", mentions: 189, alerts: 8, severity: "Medium" },
  { location: "Venice Beach", mentions: 156, alerts: 15, severity: "High" },
  { location: "Manhattan Beach", mentions: 134, alerts: 6, severity: "Medium" },
  { location: "Redondo Beach", mentions: 98, alerts: 4, severity: "Low" },
]

export default function AnalyticsPage() {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "text-green-500"
      case "negative":
        return "text-red-500"
      default:
        return "text-yellow-500"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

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

      <div className="relative z-10">
        <Navigation />

        <main className="pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">Analytics Dashboard</h1>
            <p className="text-muted-foreground">
              NLP-powered social media analytics and trending ocean safety keywords
            </p>
          </div>

          {/* Time Range Selector */}
          <div className="mb-6">
            <GlassCard>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-foreground">Time Range:</span>
                <Select defaultValue="24h">
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1h">Last Hour</SelectItem>
                    <SelectItem value="6h">Last 6 Hours</SelectItem>
                    <SelectItem value="24h">Last 24 Hours</SelectItem>
                    <SelectItem value="7d">Last 7 Days</SelectItem>
                    <SelectItem value="30d">Last 30 Days</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  Export Data
                </Button>
              </div>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Trending Keywords */}
            <div className="lg:col-span-2 space-y-6">
              <GlassCard>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Hash className="w-5 h-5 text-primary" />
                      <h2 className="text-xl font-semibold text-foreground">Trending Keywords</h2>
                    </div>
                    <Badge variant="secondary">Live Updates</Badge>
                  </div>

                  <div className="space-y-3">
                    {trendingKeywords.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-border/50"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-foreground">#{item.keyword}</h3>
                            <Badge variant="outline" className={getSentimentColor(item.sentiment)}>
                              {item.sentiment}
                            </Badge>
                            <div className="flex items-center gap-1 text-sm">
                              {item.trend.startsWith("+") ? (
                                <TrendingUp className="w-4 h-4 text-green-500" />
                              ) : (
                                <TrendingDown className="w-4 h-4 text-red-500" />
                              )}
                              <span className={item.trend.startsWith("+") ? "text-green-500" : "text-red-500"}>
                                {item.trend}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MessageSquare className="w-3 h-3" />
                              <span>{item.mentions} mentions</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              <span>{item.locations.slice(0, 2).join(", ")}</span>
                              {item.locations.length > 2 && <span>+{item.locations.length - 2} more</span>}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>

              {/* Sentiment Analysis Chart */}
              <GlassCard>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-semibold text-foreground">Sentiment Analysis</h2>
                  </div>

                  <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="w-12 h-12 text-primary mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">Sentiment Chart</h3>
                      <p className="text-muted-foreground">
                        Interactive sentiment analysis visualization would appear here
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-500">64%</div>
                      <div className="text-sm text-muted-foreground">Positive</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-500">28%</div>
                      <div className="text-sm text-muted-foreground">Neutral</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-500">8%</div>
                      <div className="text-sm text-muted-foreground">Negative</div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Location Hotspots */}
              <GlassCard>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">Location Hotspots</h2>
                  </div>

                  <div className="space-y-3">
                    {locationHotspots.map((location, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium text-foreground">{location.location}</h3>
                          <div className={`w-3 h-3 ${getSeverityColor(location.severity)} rounded-full`}></div>
                        </div>
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>{location.mentions} mentions</span>
                          <span>{location.alerts} alerts</span>
                        </div>
                        <div className="w-full bg-muted/20 rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${Math.min((location.mentions / 250) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>

              {/* Real-time Stats */}
              <GlassCard>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">Real-time Stats</h2>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Posts/Hour</span>
                      <span className="font-semibold text-foreground">127</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Active Keywords</span>
                      <span className="font-semibold text-foreground">45</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Alert Triggers</span>
                      <span className="font-semibold text-red-500">8</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Data Sources</span>
                      <span className="font-semibold text-foreground">12</span>
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Alert Thresholds */}
              <GlassCard>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">Alert Thresholds</h2>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">High Severity</span>
                      <Badge variant="destructive">100+ mentions</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Medium Severity</span>
                      <Badge variant="secondary">50+ mentions</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Negative Sentiment</span>
                      <Badge variant="outline">70%+ negative</Badge>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Configure Alerts
                  </Button>
                </div>
              </GlassCard>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
