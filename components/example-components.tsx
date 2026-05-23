"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Mic, Camera, Volume2, MessageSquare, BookOpen, Sparkles, Play, Pause, Settings } from "lucide-react"

export function ExampleComponents() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with Gradient */}
      <header className="nav-primary p-6">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">Smart Learning Assistant</h1>
            </div>
            <nav className="flex items-center space-x-2">
              <button className="nav-item">Dashboard</button>
              <button className="nav-item active">Features</button>
              <button className="nav-item">Settings</button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-6 space-y-8">
        {/* Hero Section */}
        <section className="text-center py-12">
          <h2 className="text-4xl font-bold gradient-text mb-4">AI-Powered Learning Made Accessible</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience the future of inclusive education with voice commands, smart OCR, and personalized learning
            assistance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="btn-primary">
              <Play className="w-5 h-5 mr-2" />
              Get Started
            </button>
            <button className="btn-outline">
              <BookOpen className="w-5 h-5 mr-2" />
              Learn More
            </button>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="feature-card group">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-learning-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
              <Volume2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Text-to-Speech</h3>
            <p className="text-muted-foreground text-sm">
              Convert any text to natural-sounding speech with customizable voices.
            </p>
            <Badge className="learning-badge mt-3">AI Powered</Badge>
          </div>

          <div className="feature-card group">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-learning-secondary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
              <Mic className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Voice Commands</h3>
            <p className="text-muted-foreground text-sm">
              Navigate and control the app entirely through voice interactions.
            </p>
            <Badge className="status-success mt-3">Voice Ready</Badge>
          </div>

          <div className="feature-card group">
            <div className="w-12 h-12 bg-gradient-to-br from-accent to-learning-accent rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Smart OCR</h3>
            <p className="text-muted-foreground text-sm">Extract text from images and documents with high accuracy.</p>
            <Badge className="status-info mt-3">Camera Ready</Badge>
          </div>

          <div className="feature-card group">
            <div className="w-12 h-12 bg-gradient-to-br from-learning-highlight to-warning rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Q&A Assistant</h3>
            <p className="text-muted-foreground text-sm">
              Get instant answers and explanations for your learning questions.
            </p>
            <Badge className="status-warning mt-3">Smart AI</Badge>
          </div>
        </section>

        {/* Interactive Demo Section */}
        <section className="grid lg:grid-cols-2 gap-8">
          <Card className="card-primary">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="w-5 h-5 mr-2 text-primary" />
                Voice Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search for voices</label>
                <Input placeholder="Type to search voices..." className="input-search" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Speech Rate</span>
                  <Badge variant="outline">1.0x</Badge>
                </div>
                <div className="progress-bar h-2">
                  <div className="progress-fill w-1/2"></div>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="btn-secondary flex-1">
                  <Play className="w-4 h-4 mr-2" />
                  Test Voice
                </button>
                <button className="btn-outline">
                  <Pause className="w-4 h-4" />
                </button>
              </div>
            </CardContent>
          </Card>

          <Card className="card-interactive">
            <CardHeader>
              <CardTitle className="gradient-text">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <button className="w-full btn-primary justify-start">
                <Mic className="w-5 h-5 mr-3" />
                Start Voice Recording
              </button>
              <button className="w-full btn-secondary justify-start">
                <Camera className="w-5 h-5 mr-3" />
                Scan Text from Image
              </button>
              <button className="w-full btn-accent justify-start">
                <Volume2 className="w-5 h-5 mr-3" />
                Read Current Page
              </button>
              <button className="w-full btn-outline justify-start">
                <MessageSquare className="w-5 h-5 mr-3" />
                Ask a Question
              </button>
            </CardContent>
          </Card>
        </section>

        {/* Status Indicators */}
        <section className="flex flex-wrap gap-4 justify-center">
          <div className="status-success">✓ Voice Recognition Active</div>
          <div className="status-info">📷 Camera Ready</div>
          <div className="status-warning">⚡ Processing Audio</div>
          <div className="status-error">❌ Connection Lost</div>
        </section>
      </main>
    </div>
  )
}
