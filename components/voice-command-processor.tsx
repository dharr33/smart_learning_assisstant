"use client"

import { useEffect } from "react"

interface VoiceCommandProcessorProps {
  isListening: boolean
  onCommand: (command: string) => void
  onStatusChange: (status: string) => void
}

export function VoiceCommandProcessor({ isListening, onCommand, onStatusChange }: VoiceCommandProcessorProps) {
  useEffect(() => {
    if (isListening) {
      onStatusChange("Listening for voice commands...")
    } else {
      onStatusChange("Ready - Say a command or press H for help")
    }
  }, [isListening, onStatusChange])

  // This component handles the voice command processing logic
  // The actual speech recognition is handled in the useVoiceRecognition hook

  return null // This is a logic-only component
}
