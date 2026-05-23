"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera, Mic, Globe, Settings } from "lucide-react"

interface FeatureShowcaseProps {
  onFeatureSelect: (feature: string) => void
}

export function FeatureShowcase({ onFeatureSelect }: FeatureShowcaseProps) {
  const features = [
    {
      id: "ocr",
      title: "Smart OCR Scanner",
      description: "AI-powered text recognition with instant voice output",
      icon: Camera,
      gradient: "from-primary to-accent",
      stats: "99.9% Accuracy",
    },
    {
      id: "notes",
      title: "Audio Notes Studio",
      description: "Professional voice recording with smart transcription",
      icon: Mic,
      gradient: "from-secondary to-primary",
      stats: "HD Quality",
    },
    {
      id: "language",
      title: "Global Languages",
      description: "15+ languages with native voice synthesis",
      icon: Globe,
      gradient: "from-accent to-secondary",
      stats: "15+ Languages",
    },
    {
      id: "settings",
      title: "Smart Settings",
      description: "Personalized accessibility and voice controls",
      icon: Settings,
      gradient: "from-primary to-secondary",
      stats: "Fully Customizable",
    },
  ]

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {features.map((feature, index) => {
        const Icon = feature.icon
        return (
          <Card
            key={feature.id}
            className="showcase-card group cursor-pointer hover:shadow-2xl transition-all duration-500"
            onClick={() => onFeatureSelect(feature.id)}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardContent className="p-6 text-center">
              <div
                className={`w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg animate-scale-bounce`}
              >
                <Icon className="w-10 h-10 text-white animate-rainbow" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-sm mb-4 text-muted-foreground">{feature.description}</p>
              <div className="text-xs font-semibold text-accent mb-4">{feature.stats}</div>
              <Button
                variant="outline"
                className="w-full group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:text-white transition-all duration-300 bg-transparent border-primary/30 text-primary hover:shadow-lg"
              >
                Explore
              </Button>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
