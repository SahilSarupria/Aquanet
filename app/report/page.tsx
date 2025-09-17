"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { GlassCard } from "@/components/glass-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, MapPin, Camera, Upload, Clock, CheckCircle } from "lucide-react"

export default function ReportPage() {
  const [formData, setFormData] = useState({
    type: "",
    severity: "",
    location: "",
    description: "",
    images: [] as File[],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...Array.from(e.target.files!)],
      }))
    }
  }

  if (isSubmitted) {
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

          <main className="pt-20 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center min-h-[60vh]">
              <GlassCard>
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h1 className="text-2xl font-bold text-foreground mb-2">Report Submitted Successfully!</h1>
                  <p className="text-muted-foreground mb-6">
                    Thank you for helping keep our community safe. Your report has been received and will be reviewed by
                    our team.
                  </p>
                  <div className="space-y-2 mb-6">
                    <p className="text-sm text-muted-foreground">
                      Report ID: #OCN-2024-{Math.floor(Math.random() * 10000)}
                    </p>
                    <p className="text-sm text-muted-foreground">Estimated review time: 15-30 minutes</p>
                  </div>
                  <div className="flex gap-4 justify-center">
                    <Button onClick={() => setIsSubmitted(false)}>Submit Another Report</Button>
                    <Button variant="outline" onClick={() => (window.location.href = "/")}>
                      Return to Dashboard
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </div>
          </main>
        </div>
      </div>
    )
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

        <main className="pt-20 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">Report Ocean Hazard</h1>
            <p className="text-muted-foreground">Help keep our community safe by reporting ocean hazards and threats</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Threat Type */}
            <GlassCard>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="type" className="text-base font-semibold text-foreground">
                    Threat Type *
                  </Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, type: value }))}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select threat type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rip-current">Rip Current</SelectItem>
                      <SelectItem value="strong-winds">Strong Winds</SelectItem>
                      <SelectItem value="lightning">Lightning Storm</SelectItem>
                      <SelectItem value="high-waves">High Waves</SelectItem>
                      <SelectItem value="marine-life">Dangerous Marine Life</SelectItem>
                      <SelectItem value="pollution">Water Pollution</SelectItem>
                      <SelectItem value="debris">Floating Debris</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="severity" className="text-base font-semibold text-foreground">
                    Severity Level *
                  </Label>
                  <Select
                    value={formData.severity}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, severity: value }))}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select severity level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low - Minor concern</SelectItem>
                      <SelectItem value="medium">Medium - Moderate risk</SelectItem>
                      <SelectItem value="high">High - Significant danger</SelectItem>
                      <SelectItem value="critical">Critical - Immediate threat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </GlassCard>

            {/* Location */}
            <GlassCard>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="location" className="text-base font-semibold text-foreground">
                    Location *
                  </Label>
                  <div className="mt-2 space-y-2">
                    <Input
                      id="location"
                      placeholder="Enter beach name, address, or coordinates"
                      value={formData.location}
                      onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                      className="w-full"
                    />
                    <Button type="button" variant="outline" size="sm" className="w-full bg-transparent">
                      <MapPin className="w-4 h-4 mr-2" />
                      Use Current Location
                    </Button>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Description */}
            <GlassCard>
              <div>
                <Label htmlFor="description" className="text-base font-semibold text-foreground">
                  Description *
                </Label>
                <Textarea
                  id="description"
                  placeholder="Provide detailed information about the hazard, including what you observed, when it occurred, and any other relevant details..."
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  className="mt-2 min-h-32"
                />
              </div>
            </GlassCard>

            {/* Image Upload */}
            <GlassCard>
              <div className="space-y-4">
                <div>
                  <Label className="text-base font-semibold text-foreground">Photos/Videos (Optional)</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    Upload images or videos to help document the hazard
                  </p>
                </div>

                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                    <p className="text-xs text-muted-foreground mt-1">PNG, JPG, MP4 up to 10MB each</p>
                  </label>
                </div>

                {formData.images.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">Uploaded files:</p>
                    {formData.images.map((file, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Camera className="w-4 h-4" />
                        <span>{file.name}</span>
                        <Badge variant="secondary">{(file.size / 1024 / 1024).toFixed(1)}MB</Badge>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </GlassCard>

            {/* Emergency Notice */}
            <GlassCard>
              <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-500 mb-1">Emergency Situations</h3>
                  <p className="text-sm text-muted-foreground">
                    If this is a life-threatening emergency, call 911 immediately. This form is for non-emergency hazard
                    reporting only.
                  </p>
                </div>
              </div>
            </GlassCard>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="submit"
                className="flex-1"
                disabled={
                  isSubmitting || !formData.type || !formData.severity || !formData.location || !formData.description
                }
              >
                {isSubmitting ? (
                  <>
                    <Clock className="w-4 h-4 mr-2 animate-spin" />
                    Submitting Report...
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Submit Report
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" onClick={() => window.history.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </main>
      </div>
    </div>
  )
}
