"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { GlassCard } from "@/components/glass-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Users, Award, MessageSquare, AlertTriangle, Star, TrendingUp, Calendar, MapPin } from "lucide-react"

const userProfile = {
  name: "Alex Johnson",
  username: "@alexj_oceanwatch",
  avatar: "/placeholder.svg?height=80&width=80",
  level: "Ocean Guardian",
  points: 2847,
  nextLevel: 3000,
  reportsSubmitted: 23,
  verifiedReports: 19,
  communityRank: 47,
  joinDate: "March 2024",
  badges: ["First Reporter", "Verified Contributor", "Community Helper", "Safety Advocate"],
}

const recentActivity = [
  {
    id: 1,
    type: "report",
    title: "Reported rip current at Malibu Beach",
    timestamp: "2 hours ago",
    status: "verified",
    points: 50,
  },
  {
    id: 2,
    type: "comment",
    title: "Commented on high surf warning",
    timestamp: "5 hours ago",
    status: "active",
    points: 10,
  },
  {
    id: 3,
    type: "badge",
    title: "Earned 'Safety Advocate' badge",
    timestamp: "1 day ago",
    status: "achieved",
    points: 100,
  },
]

const leaderboard = [
  { rank: 1, name: "Sarah Chen", points: 4521, reports: 67, avatar: "/placeholder.svg?height=40&width=40" },
  { rank: 2, name: "Mike Rodriguez", points: 3892, reports: 54, avatar: "/placeholder.svg?height=40&width=40" },
  { rank: 3, name: "Beach Patrol LA", points: 3654, reports: 43, avatar: "/placeholder.svg?height=40&width=40" },
  { rank: 4, name: "Ocean Safety Team", points: 3201, reports: 38, avatar: "/placeholder.svg?height=40&width=40" },
  {
    rank: 5,
    name: "Alex Johnson",
    points: 2847,
    reports: 23,
    avatar: "/placeholder.svg?height=40&width=40",
    isCurrentUser: true,
  },
]

const communityEvents = [
  {
    id: 1,
    title: "Beach Safety Workshop",
    date: "March 25, 2024",
    location: "Santa Monica Pier",
    attendees: 45,
    type: "workshop",
  },
  {
    id: 2,
    title: "Ocean Cleanup Drive",
    date: "March 30, 2024",
    location: "Venice Beach",
    attendees: 78,
    type: "cleanup",
  },
  {
    id: 3,
    title: "Lifeguard Training Session",
    date: "April 5, 2024",
    location: "Manhattan Beach",
    attendees: 23,
    type: "training",
  },
]

export default function CitizenPortalPage() {
  const [activeTab, setActiveTab] = useState("profile")

  const progressToNextLevel = ((userProfile.points % 1000) / 1000) * 100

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
            <h1 className="text-3xl font-bold text-foreground mb-2">Citizen Portal</h1>
            <p className="text-muted-foreground">Your community hub for ocean safety and engagement</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
              <TabsTrigger value="events">Events</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Overview */}
                <div className="lg:col-span-2 space-y-6">
                  <GlassCard>
                    <div className="flex items-start gap-6">
                      <Avatar className="w-20 h-20">
                        <AvatarImage src={userProfile.avatar || "/placeholder.svg"} alt={userProfile.name} />
                        <AvatarFallback>
                          {userProfile.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-2xl font-bold text-foreground">{userProfile.name}</h2>
                          <Badge variant="secondary">{userProfile.level}</Badge>
                        </div>
                        <p className="text-muted-foreground mb-4">{userProfile.username}</p>

                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-muted-foreground">Progress to next level</span>
                              <span className="text-foreground">
                                {userProfile.points}/{userProfile.nextLevel} points
                              </span>
                            </div>
                            <Progress value={progressToNextLevel} className="h-2" />
                          </div>

                          <div className="grid grid-cols-3 gap-4 text-center">
                            <div>
                              <div className="text-2xl font-bold text-foreground">{userProfile.reportsSubmitted}</div>
                              <div className="text-sm text-muted-foreground">Reports</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-green-500">{userProfile.verifiedReports}</div>
                              <div className="text-sm text-muted-foreground">Verified</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-primary">#{userProfile.communityRank}</div>
                              <div className="text-sm text-muted-foreground">Rank</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </GlassCard>

                  {/* Badges */}
                  <GlassCard>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-primary" />
                        <h3 className="text-lg font-semibold text-foreground">Achievements</h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {userProfile.badges.map((badge, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-border/50"
                          >
                            <Star className="w-6 h-6 text-yellow-500" />
                            <span className="font-medium text-foreground">{badge}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </GlassCard>

                  {/* Recent Activity */}
                  <GlassCard>
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>

                      <div className="space-y-3">
                        {recentActivity.map((activity) => (
                          <div
                            key={activity.id}
                            className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-border/50"
                          >
                            <div className="flex items-center gap-3">
                              {activity.type === "report" && <AlertTriangle className="w-5 h-5 text-primary" />}
                              {activity.type === "comment" && <MessageSquare className="w-5 h-5 text-blue-500" />}
                              {activity.type === "badge" && <Award className="w-5 h-5 text-yellow-500" />}

                              <div>
                                <p className="font-medium text-foreground">{activity.title}</p>
                                <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                              </div>
                            </div>

                            <div className="text-right">
                              <Badge variant={activity.status === "verified" ? "default" : "secondary"}>
                                {activity.status}
                              </Badge>
                              <p className="text-sm text-primary mt-1">+{activity.points} pts</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Quick Stats */}
                  <GlassCard>
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-foreground">Quick Stats</h3>

                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Member Since</span>
                          <span className="font-medium text-foreground">{userProfile.joinDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Points</span>
                          <span className="font-medium text-foreground">{userProfile.points}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Accuracy Rate</span>
                          <span className="font-medium text-green-500">82.6%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Response Time</span>
                          <span className="font-medium text-foreground">&lt; 2 hours</span>
                        </div>
                      </div>
                    </div>
                  </GlassCard>

                  {/* Quick Actions */}
                  <GlassCard>
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>

                      <div className="space-y-2">
                        <Button className="w-full justify-start">
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Report New Incident
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-transparent">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Join Discussion
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-transparent">
                          <Users className="w-4 h-4 mr-2" />
                          Find Events
                        </Button>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="leaderboard" className="space-y-6">
              <GlassCard>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-semibold text-foreground">Community Leaderboard</h2>
                  </div>

                  <div className="space-y-3">
                    {leaderboard.map((user) => (
                      <div
                        key={user.rank}
                        className={`flex items-center gap-4 p-4 rounded-lg border ${
                          user.isCurrentUser ? "bg-primary/10 border-primary/50" : "bg-card/50 border-border/50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                              user.rank === 1
                                ? "bg-yellow-500 text-white"
                                : user.rank === 2
                                  ? "bg-gray-400 text-white"
                                  : user.rank === 3
                                    ? "bg-amber-600 text-white"
                                    : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {user.rank}
                          </div>

                          <Avatar>
                            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                            <AvatarFallback>
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>

                          <div>
                            <h3 className="font-semibold text-foreground">{user.name}</h3>
                            <p className="text-sm text-muted-foreground">{user.reports} reports</p>
                          </div>
                        </div>

                        <div className="ml-auto text-right">
                          <div className="font-bold text-foreground">{user.points}</div>
                          <div className="text-sm text-muted-foreground">points</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </TabsContent>

            <TabsContent value="events" className="space-y-6">
              <GlassCard>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-semibold text-foreground">Upcoming Community Events</h2>
                  </div>

                  <div className="space-y-4">
                    {communityEvents.map((event) => (
                      <div key={event.id} className="p-4 rounded-lg bg-card/50 border border-border/50">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">{event.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                <span>{event.date}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                <span>{event.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="w-3 h-3" />
                                <span>{event.attendees} attending</span>
                              </div>
                            </div>
                          </div>
                          <Badge variant="outline">{event.type}</Badge>
                        </div>

                        <Button size="sm">Join Event</Button>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </TabsContent>

            <TabsContent value="resources" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassCard>
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Safety Guidelines</h3>
                    <div className="space-y-2">
                      <Button variant="ghost" className="w-full justify-start">
                        Ocean Safety Basics
                      </Button>
                      <Button variant="ghost" className="w-full justify-start">
                        Rip Current Identification
                      </Button>
                      <Button variant="ghost" className="w-full justify-start">
                        Emergency Procedures
                      </Button>
                      <Button variant="ghost" className="w-full justify-start">
                        Weather Awareness
                      </Button>
                    </div>
                  </div>
                </GlassCard>

                <GlassCard>
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Training Materials</h3>
                    <div className="space-y-2">
                      <Button variant="ghost" className="w-full justify-start">
                        Reporting Best Practices
                      </Button>
                      <Button variant="ghost" className="w-full justify-start">
                        Photo Documentation
                      </Button>
                      <Button variant="ghost" className="w-full justify-start">
                        Community Guidelines
                      </Button>
                      <Button variant="ghost" className="w-full justify-start">
                        Verification Process
                      </Button>
                    </div>
                  </div>
                </GlassCard>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
