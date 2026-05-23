"use client"

import { useEffect, useRef } from "react"

interface VoiceVisualizerProps {
  isActive: boolean
}

export function VoiceVisualizer({ isActive }: VoiceVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = 300
    canvas.height = 100

    let animationId: number

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (isActive) {
        // Draw animated waveform
        const bars = 20
        const barWidth = canvas.width / bars
        const time = Date.now() * 0.005

        for (let i = 0; i < bars; i++) {
          const height = Math.sin(time + i * 0.5) * 30 + 40
          const x = i * barWidth
          const y = (canvas.height - height) / 2

          // Gradient for bars
          const gradient = ctx.createLinearGradient(0, y, 0, y + height)
          gradient.addColorStop(0, "#3b82f6")
          gradient.addColorStop(0.5, "#8b5cf6")
          gradient.addColorStop(1, "#06b6d4")

          ctx.fillStyle = gradient
          ctx.fillRect(x + 2, y, barWidth - 4, height)
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [isActive])

  return (
    <div className="flex justify-center mt-4">
      <canvas ref={canvasRef} className="rounded-lg bg-white/10 backdrop-blur-sm border border-white/20" />
    </div>
  )
}
