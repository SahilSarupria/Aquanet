"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { GlassCard } from "@/components/glass-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Share, Search, TrendingUp, MapPin, Clock, AlertTriangle } from "lucide-react"

const mockPosts = [
  {
    id: 1,
    user: { name: "Sarah Chen", username: "@sarahc_beach", avatar: "/placeholder.svg?height=40&width=40" },
    content:
      "Strong rip current spotted at Manhattan Beach! 🌊⚠️ Lifeguards have posted warnings. Stay safe everyone! #OceanSafety #RipCurrent",
    timestamp: "2 hours ago",
    location: "Manhattan Beach, CA",
    likes: 24,
    comments: 8,
    shares: 12,
    verified: true,
    severity: "High",
    hashtags: ["#OceanSafety", "#RipCurrent", "#ManhattanBeach"],
  },
  {
    id: 2,
    user: { name: "Beach Patrol LA", username: "@beachpatrol_la", avatar: "/placeholder.svg?height=40&width=40" },
    content:
      "Weather update: High surf advisory in effect through tomorrow evening. Waves 6-8ft with occasional 10ft sets. Exercise extreme caution. 🏄‍♂️⚠️",
    timestamp: "4 hours ago",
    location: "Los Angeles County",
    likes: 156,
    comments: 23,
    shares: 89,
    verified: true,
    severity: "Medium",
    hashtags: ["#HighSurf", "#WeatherAlert", "#LABeaches"],
  },
  {
    id: 3,
    user: { name: "Mike Rodriguez", username: "@surfer_mike", avatar: "/placeholder.svg?height=40&width=40" },
    content:
      "Beautiful sunset at Malibu but noticed some unusual marine life activity. Saw several jellyfish near the shore. Heads up! 🌅🎐",
    timestamp: "6 hours ago",
    location: "Malibu, CA",
    likes: 67,
    comments: 15,
    shares: 8,
    verified: false,
    severity: "Low",
    hashtags: ["#MarineLife", "#Malibu", "#BeachSafety"],
  },
]

const trendingTopics = [
  { tag: "#OceanSafety", posts: 1247, trend: "+89%" },
  { tag: "#RipCurrent", posts: 892, trend: "+156%" },
  { tag: "#HighSurf", posts: 634, trend: "+45%" },
  { tag: "#BeachAlert", posts: 423, trend: "+234%" },
  { tag: "#MarineLife", posts: 312, trend: "+67%" },
]

export default function SocialFeedPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState("all")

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

        <main className="pt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">Social Feed</h1>
            <p className="text-muted-foreground">Real-time community reports and ocean safety updates</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Feed */}
            <div className="lg:col-span-3 space-y-6">
              {/* Search and Filters */}
              <GlassCard>
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search posts, hashtags, or locations..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={filter === "all" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("all")}
                    >
                      All
                    </Button>
                    <Button
                      variant={filter === "verified" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("verified")}
                    >
                      Verified
                    </Button>
                    <Button
                      variant={filter === "high-severity" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("high-severity")}
                    >
                      High Priority
                    </Button>
                  </div>
                </div>
              </GlassCard>

              {/* Posts */}
              {mockPosts.map((post) => (
                <GlassCard key={post.id}>
                  <div className="space-y-4">
                    {/* Post Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={post.user.avatar || "/placeholder.svg"} alt={post.user.name} />
                          <AvatarFallback>
                            {post.user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-foreground">{post.user.name}</h3>
                            {post.verified && (
                              <Badge variant="secondary" className="text-xs">
                                Verified
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{post.user.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 ${getSeverityColor(post.severity)} rounded-full`}></div>
                        <Badge variant="outline" className="text-xs">
                          {post.severity}
                        </Badge>
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="space-y-3">
                      <p className="text-foreground leading-relaxed">{post.content}</p>

                      {/* Hashtags */}
                      <div className="flex flex-wrap gap-2">
                        {post.hashtags.map((tag, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Post Meta */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.timestamp}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{post.location}</span>
                      </div>
                    </div>

                    {/* Post Actions */}
                    <div className="flex items-center justify-between pt-3 border-t border-border/50">
                      <div className="flex items-center gap-6">
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-red-500">
                          <Heart className="w-4 h-4 mr-1" />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-blue-500">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          {post.comments}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-green-500">
                          <Share className="w-4 h-4 mr-1" />
                          {post.shares}
                        </Button>
                      </div>
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <AlertTriangle className="w-4 h-4 mr-1" />
                        Report
                      </Button>
                    </div>
                  </div>
                </GlassCard>
              ))}

              <div className="text-center">
                <Button variant="outline">Load More Posts</Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Trending Topics */}
              <GlassCard>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">Trending</h2>
                  </div>

                  <div className="space-y-3">
                    {trendingTopics.map((topic, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground cursor-pointer hover:text-primary">{topic.tag}</p>
                          <p className="text-sm text-muted-foreground">{topic.posts} posts</p>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {topic.trend}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>

              {/* Quick Stats */}
              <GlassCard>
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-foreground">Today's Activity</h2>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">New Reports</span>
                      <span className="font-semibold text-foreground">47</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Active Alerts</span>
                      <span className="font-semibold text-red-500">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Community Posts</span>
                      <span className="font-semibold text-foreground">234</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Verified Sources</span>
                      <span className="font-semibold text-green-500">89</span>
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Emergency Contact */}
              <GlassCard>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                    <h2 className="text-lg font-semibold text-foreground">Emergency</h2>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      For life-threatening emergencies, call 911 immediately.
                    </p>
                    <Button className="w-full bg-red-500 hover:bg-red-600">Emergency Services</Button>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
