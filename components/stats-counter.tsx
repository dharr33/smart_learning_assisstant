"use client"

import { useEffect, useState } from "react"

export function StatsCounter() {
  const [counts, setCounts] = useState({ users: 0, languages: 0, accuracy: 0 })

  useEffect(() => {
    const targets = { users: 10000, languages: 15, accuracy: 99 }
    const duration = 2000
    const steps = 60

    const increment = {
      users: targets.users / steps,
      languages: targets.languages / steps,
      accuracy: targets.accuracy / steps,
    }

    let step = 0
    const timer = setInterval(() => {
      step++
      setCounts({
        users: Math.min(Math.floor(increment.users * step), targets.users),
        languages: Math.min(Math.floor(increment.languages * step), targets.languages),
        accuracy: Math.min(Math.floor(increment.accuracy * step), targets.accuracy),
      })

      if (step >= steps) {
        clearInterval(timer)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-12">
      <div className="text-center animate-scale-in">
        <div className="text-4xl font-black text-primary mb-2">{counts.users.toLocaleString()}+</div>
        <div className="text-sm text-muted-foreground font-medium">Active Users</div>
      </div>
      <div className="text-center animate-scale-in animation-delay-200">
        <div className="text-4xl font-black text-secondary mb-2">{counts.languages}+</div>
        <div className="text-sm text-muted-foreground font-medium">Languages</div>
      </div>
      <div className="text-center animate-scale-in animation-delay-400">
        <div className="text-4xl font-black text-accent mb-2">{counts.accuracy}%</div>
        <div className="text-sm text-muted-foreground font-medium">Accuracy</div>
      </div>
    </div>
  )
}
