"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Contrast, Volume2, Mic2, Download, Trash2 } from "lucide-react"
import { useTTS } from "@/hooks/use-tts"

interface TTSSettings {
  rate: number
  pitch: number
  volume: number
  voice: string
}

interface SettingsPanelProps {
  ttsSettings: TTSSettings
  isHighContrast: boolean
  onSettingsChange: (settings: Partial<TTSSettings>) => void
  onHighContrastToggle: () => void
}

export function SettingsPanel({
  ttsSettings,
  isHighContrast,
  onSettingsChange,
  onHighContrastToggle,
}: SettingsPanelProps) {
  const [reducedMotion, setReducedMotion] = useState(false)
  const [fontSize, setFontSize] = useState(16)
  const [autoRead, setAutoRead] = useState(true)

  const { voices, speak, updateSettings } = useTTS()

  const handleTTSChange = (key: keyof TTSSettings, value: number | string) => {
    const newSettings = { [key]: value }
    updateSettings(newSettings)
    onSettingsChange(newSettings)
  }

  const testVoice = () => {
    speak("This is a test of the current voice settings. The voice sounds clear and natural.")
  }

  const resetSettings = () => {
    const defaultSettings = {
      rate: 1,
      pitch: 1,
      volume: 1,
      voice: voices[0]?.name || "",
    }
    updateSettings(defaultSettings)
    onSettingsChange(defaultSettings)
    speak("Settings reset to default values")
  }

  const exportData = () => {
    const data = {
      ttsSettings,
      isHighContrast,
      reducedMotion,
      fontSize,
      autoRead,
      exportDate: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "smart-learning-assistant-settings.json"
    a.click()
    URL.revokeObjectURL(url)

    speak("Settings exported successfully")
  }

  const deleteAllData = () => {
    if (confirm("Are you sure you want to delete all data? This cannot be undone.")) {
      localStorage.clear()
      speak("All data has been deleted")
      // Reset to defaults
      resetSettings()
    }
  }

  return (
    <div className="space-y-6">
      {/* Voice Settings */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="flex items-center text-xl">
            <Volume2 className="w-5 h-5 mr-3 text-primary" />
            Voice Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Voice Selection */}
          <div className="space-y-3">
            <Label htmlFor="voice-select" className="text-base font-medium">
              Voice Selection
            </Label>
            <Select value={ttsSettings.voice} onValueChange={(value) => handleTTSChange("voice", value)}>
              <SelectTrigger id="voice-select" className="h-12">
                <SelectValue placeholder="Select a voice" />
              </SelectTrigger>
              <SelectContent>
                {voices.map((voice) => (
                  <SelectItem key={voice.name} value={voice.name}>
                    <div className="flex items-center justify-between w-full">
                      <span>{voice.name}</span>
                      <Badge variant="outline" className="ml-2">
                        {voice.lang}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Speech Rate */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="rate-slider" className="text-base font-medium">
                Speech Rate
              </Label>
              <Badge variant="secondary">{ttsSettings.rate.toFixed(1)}x</Badge>
            </div>
            <Slider
              id="rate-slider"
              min={0.5}
              max={2}
              step={0.1}
              value={[ttsSettings.rate]}
              onValueChange={([value]) => handleTTSChange("rate", value)}
              className="w-full"
              aria-label="Speech rate"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Slow (0.5x)</span>
              <span>Normal (1.0x)</span>
              <span>Fast (2.0x)</span>
            </div>
          </div>

          {/* Pitch */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="pitch-slider" className="text-base font-medium">
                Voice Pitch
              </Label>
              <Badge variant="secondary">{ttsSettings.pitch.toFixed(1)}</Badge>
            </div>
            <Slider
              id="pitch-slider"
              min={0.5}
              max={2}
              step={0.1}
              value={[ttsSettings.pitch]}
              onValueChange={([value]) => handleTTSChange("pitch", value)}
              className="w-full"
              aria-label="Voice pitch"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Low</span>
              <span>Normal</span>
              <span>High</span>
            </div>
          </div>

          {/* Volume */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="volume-slider" className="text-base font-medium">
                Volume
              </Label>
              <Badge variant="secondary">{Math.round(ttsSettings.volume * 100)}%</Badge>
            </div>
            <Slider
              id="volume-slider"
              min={0}
              max={1}
              step={0.1}
              value={[ttsSettings.volume]}
              onValueChange={([value]) => handleTTSChange("volume", value)}
              className="w-full"
              aria-label="Voice volume"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Mute</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={testVoice} className="flex-1 h-12">
              <Volume2 className="w-4 h-4 mr-2" />
              Test Voice
            </Button>
            <Button onClick={resetSettings} variant="outline" className="h-12 bg-transparent">
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Accessibility Settings */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="flex items-center text-xl">
            <Contrast className="w-5 h-5 mr-3 text-primary" />
            Accessibility Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* High Contrast */}
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
            <div className="flex-1">
              <Label htmlFor="high-contrast" className="text-base font-medium">
                High Contrast Mode
              </Label>
              <p className="text-sm text-muted-foreground mt-1">Increases contrast for better visibility</p>
            </div>
            <Switch
              id="high-contrast"
              checked={isHighContrast}
              onCheckedChange={onHighContrastToggle}
              className="ml-4"
            />
          </div>

          {/* Reduced Motion */}
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
            <div className="flex-1">
              <Label htmlFor="reduced-motion" className="text-base font-medium">
                Reduce Motion
              </Label>
              <p className="text-sm text-muted-foreground mt-1">Reduces animations and transitions</p>
            </div>
            <Switch id="reduced-motion" checked={reducedMotion} onCheckedChange={setReducedMotion} className="ml-4" />
          </div>

          {/* Auto Read */}
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
            <div className="flex-1">
              <Label htmlFor="auto-read" className="text-base font-medium">
                Auto Read Content
              </Label>
              <p className="text-sm text-muted-foreground mt-1">Automatically read new content when it appears</p>
            </div>
            <Switch id="auto-read" checked={autoRead} onCheckedChange={setAutoRead} className="ml-4" />
          </div>

          {/* Font Size */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="font-size-slider" className="text-base font-medium">
                Font Size
              </Label>
              <Badge variant="secondary">{fontSize}px</Badge>
            </div>
            <Slider
              id="font-size-slider"
              min={12}
              max={24}
              step={1}
              value={[fontSize]}
              onValueChange={([value]) => setFontSize(value)}
              className="w-full"
              aria-label="Font size"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Small (12px)</span>
              <span>Medium (16px)</span>
              <span>Large (24px)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Voice Commands for Settings */}
      <Card className="card-primary border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center text-xl text-primary">
            <Mic2 className="w-5 h-5 mr-3" />
            Voice Commands for Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="p-3 bg-primary/5 rounded-lg">
              <h4 className="font-medium text-primary mb-2">Volume Control</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• "Volume up"</li>
                <li>• "Volume down"</li>
                <li>• "Set volume to 50 percent"</li>
              </ul>
            </div>
            <div className="p-3 bg-secondary/5 rounded-lg">
              <h4 className="font-medium text-secondary mb-2">Speed Control</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• "Speed up"</li>
                <li>• "Slow down"</li>
                <li>• "Normal speed"</li>
              </ul>
            </div>
            <div className="p-3 bg-accent/5 rounded-lg">
              <h4 className="font-medium text-accent mb-2">Accessibility</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• "Enable high contrast"</li>
                <li>• "Disable high contrast"</li>
                <li>• "Toggle high contrast"</li>
              </ul>
            </div>
            <div className="p-3 bg-warning/5 rounded-lg">
              <h4 className="font-medium text-warning mb-2">General</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• "Test voice"</li>
                <li>• "Reset settings"</li>
                <li>• "Export data"</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Data */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="text-xl">Privacy & Data Management</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="outline" className="h-12 justify-start bg-transparent" onClick={exportData}>
              <Download className="w-4 h-4 mr-2" />
              Export My Data
            </Button>
            <Button variant="destructive" className="h-12 justify-start" onClick={deleteAllData}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete All Data
            </Button>
          </div>
          <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">
              🔒 <strong>Privacy First:</strong> All your data is stored locally on your device. No information is sent
              to external servers unless you explicitly enable cloud sync. Your voice recordings and settings are
              encrypted for security.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
