"use client"

import { useEffect, useRef } from "react"

interface AnimatedBackgroundProps {
  isDarkMode: boolean
  isHighContrast: boolean
}

export function AnimatedBackground({ isDarkMode, isHighContrast }: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Subtle animated particles
    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
      color: string
    }> = []

    // Create vibrant, colorful particles
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.6 + 0.2,
        color: isHighContrast
          ? isDarkMode
            ? "#ffffff"
            : "#000000"
          : isDarkMode
            ? `hsl(${220 + Math.random() * 60}, 60%, 60%)`
            : `hsl(${220 + Math.random() * 80}, 70%, 50%)`,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Balanced background gradient
      if (!isHighContrast) {
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
        if (isDarkMode) {
          gradient.addColorStop(0, "rgba(30, 64, 175, 0.1)")
          gradient.addColorStop(0.3, "rgba(124, 58, 237, 0.08)")
          gradient.addColorStop(0.6, "rgba(8, 145, 178, 0.06)")
          gradient.addColorStop(1, "rgba(5, 150, 105, 0.04)")
        } else {
          gradient.addColorStop(0, "rgba(30, 64, 175, 0.12)")
          gradient.addColorStop(0.3, "rgba(124, 58, 237, 0.1)")
          gradient.addColorStop(0.6, "rgba(8, 145, 178, 0.08)")
          gradient.addColorStop(1, "rgba(5, 150, 105, 0.06)")
        }
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }

      // Update and draw particles
      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        // Draw particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.globalAlpha = particle.opacity
        ctx.fill()
      })

      // Draw vibrant connections
      if (!isHighContrast) {
        particles.forEach((particle, i) => {
          particles.slice(i + 1).forEach((otherParticle) => {
            const dx = particle.x - otherParticle.x
            const dy = particle.y - otherParticle.y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance < 150) {
              ctx.beginPath()
              ctx.moveTo(particle.x, particle.y)
              ctx.lineTo(otherParticle.x, otherParticle.y)
              ctx.strokeStyle = isDarkMode 
                ? `hsl(${220 + Math.random() * 60}, 60%, 50%)` 
                : `hsl(${220 + Math.random() * 80}, 70%, 40%)`
              ctx.globalAlpha = ((150 - distance) / 150) * 0.3
              ctx.lineWidth = 1.5
              ctx.stroke()
            }
          })
        })
      }

      ctx.globalAlpha = 1
      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [isDarkMode, isHighContrast])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        background: isHighContrast ? (isDarkMode ? "#000000" : "#ffffff") : "transparent",
      }}
    />
  )
}
