"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mic, Volume2, Camera, Settings, Globe, Contrast, HelpCircle } from "lucide-react"

interface HelpPanelProps {
  onCommandSpoken: (text: string) => void
  supportedLanguages: { [key: string]: { name: string; voice: string } }
  currentLanguage: string
}

export function HelpPanel({ onCommandSpoken, supportedLanguages, currentLanguage }: HelpPanelProps) {
  const voiceCommands = [
    {
      category: "Navigation",
      icon: <HelpCircle className="w-5 h-5" />,
      commands: [
        { command: "Help", description: "Open this help panel" },
        { command: 'Home" or "Main', description: "Return to main screen" },
        { command: "Scan text", description: "Open camera for OCR text scanning" },
        { command: "Record note", description: "Open audio notes section" },
        { command: "Settings", description: "Open settings panel" },
        { command: "Language", description: "Open language settings" },
        { command: "Open menu", description: "Focus on navigation menu" },
        { command: "Go to dashboard", description: "Navigate to main dashboard" },
      ],
    },
    {
      category: "Text & Reading",
      icon: <Volume2 className="w-5 h-5" />,
      commands: [
        { command: "Read this", description: "Read current page content aloud" },
        { command: "Read page", description: "Read entire page content" },
        { command: 'Stop" or "Pause', description: "Stop current speech" },
        { command: "Continue reading", description: "Resume reading from where stopped" },
        { command: "Read summary", description: "Read summary of extracted text" },
        { command: "Read full text", description: "Read complete extracted text" },
      ],
    },
    {
      category: "Audio Controls",
      icon: <Volume2 className="w-5 h-5" />,
      commands: [
        { command: "Volume up", description: "Increase voice volume" },
        { command: "Volume down", description: "Decrease voice volume" },
        { command: "Speed up", description: "Increase reading speed" },
        { command: "Slow down", description: "Decrease reading speed" },
        { command: "Normal speed", description: "Reset to normal speed" },
        { command: "Test voice", description: "Test current voice settings" },
      ],
    },
    {
      category: "Recording",
      icon: <Mic className="w-5 h-5" />,
      commands: [
        { command: "Start recording", description: "Begin audio note recording" },
        { command: "Stop recording", description: "End current recording" },
        { command: "Play last note", description: "Play most recent audio note" },
        { command: "Delete note", description: "Remove selected audio note" },
        { command: "Start listening", description: "Activate voice recognition" },
        { command: "Stop listening", description: "Deactivate voice recognition" },
      ],
    },
    {
      category: "Camera & OCR",
      icon: <Camera className="w-5 h-5" />,
      commands: [
        { command: "Scan text", description: "Open camera for text scanning" },
        { command: "Capture image", description: "Take photo for OCR processing" },
        { command: "Start camera", description: "Activate camera for scanning" },
        { command: "Stop camera", description: "Deactivate camera" },
        { command: "Upload image", description: "Upload image file for OCR" },
        { command: "Simplify text", description: "Simplify extracted text" },
      ],
    },
    {
      category: "Accessibility",
      icon: <Contrast className="w-5 h-5" />,
      commands: [
        { command: "Enable high contrast", description: "Turn on high contrast mode" },
        { command: "Disable high contrast", description: "Turn off high contrast mode" },
        { command: "Toggle high contrast", description: "Switch high contrast on/off" },
        { command: "Increase font size", description: "Make text larger" },
        { command: "Decrease font size", description: "Make text smaller" },
        { command: "Reset settings", description: "Restore default settings" },
      ],
    },
    {
      category: "Language",
      icon: <Globe className="w-5 h-5" />,
      commands: [
        { command: "Change language to Hindi", description: "Switch to Hindi language" },
        { command: "Change language to Bengali", description: "Switch to Bengali language" },
        { command: "Change language to Tamil", description: "Switch to Tamil language" },
        { command: "Change language to English", description: "Switch to English language" },
        { command: "Change language to Telugu", description: "Switch to Telugu language" },
        { command: "Change language to Marathi", description: "Switch to Marathi language" },
      ],
    },
    {
      category: "Data Management",
      icon: <Settings className="w-5 h-5" />,
      commands: [
        { command: "Export data", description: "Download all user data" },
        { command: "Delete all data", description: "Remove all stored information" },
        { command: "Backup settings", description: "Save current configuration" },
        { command: "Clear cache", description: "Clear temporary data" },
      ],
    },
  ]

  const keyboardShortcuts = [
    { key: "H", description: "Open Help panel" },
    { key: "C", description: "Open Camera/OCR" },
    { key: "N", description: "Open Notes" },
    { key: "S", description: "Open Settings" },
    { key: "L", description: "Open Language settings" },
    { key: "M", description: "Return to Main screen" },
    { key: "T", description: "Toggle High Contrast mode" },
    { key: "Space", description: "Toggle voice listening" },
    { key: "Tab", description: "Navigate between elements" },
    { key: "Enter", description: "Activate focused element" },
    { key: "Escape", description: "Cancel current action" },
    { key: "Arrow Keys", description: "Navigate through options" },
  ]

  const speakCommand = (command: string) => {
    onCommandSpoken(`Voice command example: ${command}`)
  }

  return (
    <div className="space-y-6">
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="text-2xl gradient-text text-center">Complete Voice Commands Guide</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center p-4 bg-primary/5 rounded-lg border border-primary/20">
            <h3 className="text-lg font-semibold text-primary mb-2">
              🎤 Current Language: {supportedLanguages[currentLanguage]?.name}
            </h3>
            <p className="text-muted-foreground">
              All voice commands work in your selected language. The app is designed to be fully accessible through
              voice commands and keyboard navigation.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="font-semibold mb-2 text-lg">🚀 Getting Started</h3>
              <ul className="space-y-1 text-sm">
                <li>• Press the big "Start Listening" button or Space key</li>
                <li>• Speak any command clearly and naturally</li>
                <li>• Use keyboard shortcuts for quick navigation</li>
                <li>• All actions provide immediate audio feedback</li>
                <li>• Say "Help" anytime to return to this guide</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2 text-lg">♿ Accessibility Features</h3>
              <ul className="space-y-1 text-sm">
                <li>• Full screen reader compatibility (TalkBack, VoiceOver)</li>
                <li>• Complete voice-first navigation</li>
                <li>• High contrast mode for visual impairments</li>
                <li>• Keyboard-only operation support</li>
                <li>• Multilingual voice commands</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Voice Commands by Category */}
      {voiceCommands.map((category, index) => (
        <Card key={index} className="card-primary">
          <CardHeader>
            <CardTitle className="flex items-center text-xl">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mr-3 text-primary">
                {category.icon}
              </div>
              {category.category} Commands
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 lg:grid-cols-2">
              {category.commands.map((item, cmdIndex) => (
                <div
                  key={cmdIndex}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/30 transition-colors"
                >
                  <div className="flex-1">
                    <Badge variant="outline" className="mr-3 font-mono text-xs">
                      "{item.command}"
                    </Badge>
                    <span className="text-sm">{item.description}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => speakCommand(item.command)}
                    className="ml-2 h-8 w-16 text-xs"
                    aria-label={`Try command: ${item.command}`}
                  >
                    Try It
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Keyboard Shortcuts */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="text-xl">⌨️ Keyboard Shortcuts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {keyboardShortcuts.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <Badge variant="secondary" className="font-mono">
                  {item.key}
                </Badge>
                <span className="text-sm flex-1 ml-3">{item.description}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Features Overview */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="text-xl">🌟 Features Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2 flex items-center">
                  <Camera className="w-5 h-5 mr-2 text-primary" />📷 Smart Text Scanner (OCR)
                </h3>
                <p className="text-sm text-muted-foreground">
                  Use your camera to scan printed text from books, documents, signs, or handwritten notes. The extracted
                  text is automatically read aloud and can be simplified for easier understanding. Supports multiple
                  languages and provides text summaries.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2 flex items-center">
                  <Mic className="w-5 h-5 mr-2 text-secondary" />🎤 Audio Notes & Recording
                </h3>
                <p className="text-sm text-muted-foreground">
                  Record voice notes for studying, lectures, reminders, or capturing thoughts. All notes are stored
                  securely on your device with encryption. Organize notes with custom titles and play them back with
                  voice commands.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2 flex items-center">
                  <Volume2 className="w-5 h-5 mr-2 text-accent" />🔊 Advanced Text-to-Speech
                </h3>
                <p className="text-sm text-muted-foreground">
                  Highly customizable voice output with adjustable speed, pitch, volume, and voice selection. Works with
                  all text content including OCR results, web pages, and interface elements. Supports multiple languages
                  and natural-sounding voices.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2 flex items-center">
                  <Globe className="w-5 h-5 mr-2 text-learning-accent" />🌐 Multilingual Support
                </h3>
                <p className="text-sm text-muted-foreground">
                  Full support for multiple languages including Hindi, Bengali, Tamil, Telugu, Marathi, and other Indian
                  languages, plus international languages. Voice commands work in your preferred language with native
                  voice synthesis.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg border border-primary/10">
            <h4 className="font-semibold text-primary mb-2">🔒 Privacy & Security</h4>
            <p className="text-sm text-muted-foreground">
              Your privacy is our priority. All data including voice recordings, notes, and settings are stored locally
              on your device with AES encryption. No internet connection required for core features. You have complete
              control over your data with export and delete options.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Troubleshooting */}
      <Card className="card-primary">
        <CardHeader>
          <CardTitle className="text-xl">🔧 Troubleshooting & Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-primary">🎤 Voice recognition not working?</h4>
                <p className="text-sm text-muted-foreground">
                  • Check microphone permissions in browser settings
                  <br />• Speak clearly with minimal background noise
                  <br />• Try refreshing the page if issues persist
                  <br />• Ensure you're using a supported browser (Chrome, Safari)
                </p>
              </div>

              <div>
                <h4 className="font-medium text-secondary">📷 Camera not accessible?</h4>
                <p className="text-sm text-muted-foreground">
                  • Grant camera permissions when prompted
                  <br />• Try refreshing the page if camera doesn't start
                  <br />• Check if other apps are using the camera
                  <br />• Use the upload option as an alternative
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-accent">📖 OCR not recognizing text?</h4>
                <p className="text-sm text-muted-foreground">
                  • Ensure good lighting and hold camera steady
                  <br />• Text should be clear and well-focused
                  <br />• Try different angles or distances
                  <br />• Works best with printed text, handwriting may vary
                </p>
              </div>

              <div>
                <h4 className="font-medium text-learning-accent">🔊 Audio playback issues?</h4>
                <p className="text-sm text-muted-foreground">
                  • Check device volume and browser audio permissions
                  <br />• Try using headphones for better audio quality
                  <br />• Adjust voice settings in the Settings panel
                  <br />• Test different voices if current one doesn't work
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
            <h4 className="font-medium text-warning mb-2">💡 Pro Tips for Best Experience</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Use the large "Start Listening" button for easy access</li>
              <li>• Speak commands naturally - no need to be robotic</li>
              <li>• Use keyboard shortcuts for faster navigation</li>
              <li>• Enable high contrast mode if you have visual impairments</li>
              <li>• Adjust voice speed and volume to your preference</li>
              <li>• Try different languages to find the most comfortable one</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Help */}
      <Card className="card-primary border-destructive/20">
        <CardHeader>
          <CardTitle className="text-xl text-destructive">🆘 Need Immediate Help?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-4 bg-destructive/5 rounded-lg">
              <h4 className="font-medium text-destructive mb-2">Quick Recovery Commands</h4>
              <div className="grid gap-2 sm:grid-cols-2 text-sm">
                <div>• Say "Help" to return to this guide</div>
                <div>• Say "Home" to go to main screen</div>
                <div>• Press H key for help</div>
                <div>• Press M key for main screen</div>
                <div>• Press Space to toggle voice listening</div>
                <div>• Press T for high contrast mode</div>
              </div>
            </div>

            <div className="text-center">
              <Button
                onClick={() =>
                  onCommandSpoken("Emergency help activated. Returning to main screen with voice guidance.")
                }
                variant="destructive"
                size="lg"
                className="w-full h-12"
              >
                🆘 Emergency Reset - Return to Main Screen
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
