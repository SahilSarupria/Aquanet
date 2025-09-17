import { Navigation } from "@/components/navigation"
import { DashboardStats } from "@/components/dashboard-stats"
import { RecentIncidents } from "@/components/recent-incidents"
import { ThreatMap } from "@/components/threat-map"
import { GlassCard } from "@/components/glass-card"
import { Button } from "@/components/ui/button"
import { Database, Microscope, BarChart3 } from "lucide-react"

export default function HomePage() {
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
          {/* Hero Section */}
          <div className="mb-8">
            <div className="glass-card-dark p-6 rounded-lg">
              <div className="text-center py-8">
                <h1 className="text-4xl font-bold text-high-contrast mb-4">AI-Driven Marine Biodiversity Platform</h1>
                <p className="text-xl text-slate-200 mb-6 max-w-3xl mx-auto">
                  Unified data platform integrating oceanographic, fisheries, and molecular biodiversity insights for
                  sustainable marine resource management and ecosystem conservation
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    <Database className="w-5 h-5 mr-2" />
                    Upload Research Data
                  </Button>
                  <Button variant="outline" size="lg">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    View AI Analytics
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Dashboard Stats */}
          <div className="mb-8">
            <DashboardStats />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="space-y-6">
              <RecentIncidents />

              {/* Quick Actions */}
              <GlassCard>
                <h3 className="text-lg font-semibold text-white mb-4">Research Tools</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 flex-col bg-transparent">
                    <Database className="w-6 h-6 mb-2" />
                    Data Upload
                  </Button>
                  <Button variant="outline" className="h-20 flex-col bg-transparent">
                    <Microscope className="w-6 h-6 mb-2" />
                    Species Analysis
                  </Button>
                </div>
              </GlassCard>
            </div>

            <div className="space-y-6">
              <ThreatMap />

              {/* Research Insights */}
              <GlassCard>
                <h3 className="text-lg font-semibold text-white mb-4">AI Research Insights</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-300">Species Diversity Index</span>
                    <span className="text-sm font-medium text-white">+12.5%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-300">eDNA Detections</span>
                    <span className="text-sm font-medium text-white">+34 species</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-300">Otolith Classifications</span>
                    <span className="text-sm font-medium text-white">98.7% accuracy</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Footer */}
          <div className="pb-8">
            <GlassCard>
              <div className="text-center py-4">
                <p className="text-slate-300">
                  Centre for Marine Living Resources and Ecology (CMLRE) - Ministry of Earth Sciences, India
                </p>
              </div>
            </GlassCard>
          </div>
        </main>
      </div>
    </div>
  )
}
