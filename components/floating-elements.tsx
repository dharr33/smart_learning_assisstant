"use client"

import { useEffect, useState } from "react"
import { Sparkles, Star, Zap, Heart, Brain } from "lucide-react"

interface FloatingElementsProps {
  mousePosition: { x: number; y: number }
}

export function FloatingElements({ mousePosition }: FloatingElementsProps) {
  const [elements, setElements] = useState<
    Array<{
      id: number
      x: number
      y: number
      icon: any
      delay: number
      color: string
      size: number
    }>
  >([])

  useEffect(() => {
    const icons = [Sparkles, Star, Zap, Heart, Brain]
    const colors = [
      "text-primary",
      "text-secondary", 
      "text-accent",
      "text-success",
      "text-warning"
    ]
    const newElements = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      icon: icons[Math.floor(Math.random() * icons.length)],
      delay: Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4,
    }))
    setElements(newElements)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-5">
      {elements.map((element) => {
        const Icon = element.icon
        return (
          <div
            key={element.id}
            className={`absolute animate-float opacity-30 hover:opacity-60 transition-opacity duration-300 ${element.color}`}
            style={{
              left: element.x,
              top: element.y,
              animationDelay: `${element.delay}s`,
              transform: `translate(${(mousePosition.x - element.x) * 0.02}px, ${(mousePosition.y - element.y) * 0.02}px)`,
              transition: "transform 0.3s ease-out",
            }}
          >
            <Icon 
              className={`animate-bounce-colorful`}
              style={{ 
                width: `${element.size}px`, 
                height: `${element.size}px`,
                filter: 'drop-shadow(0 0 8px currentColor)'
              }} 
            />
          </div>
        )
      })}
    </div>
  )
}
