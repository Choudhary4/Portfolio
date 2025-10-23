"use client"

import { useState, useEffect } from "react"
import type React from "react"

interface TypewriterProps {
  text: string
  delay?: number          // delay before typing starts
  speed?: number          // typing speed
  deleteSpeed?: number    // deleting speed
  pauseBeforeDelete?: number // how long to wait after typing before deleting
  pauseBeforeType?: number   // how long to wait after deleting before retyping
  className?: string
  style?: React.CSSProperties
}

export function Typewriter({
  text,
  delay = 500,
  speed = 200,
  deleteSpeed = 50,
  pauseBeforeDelete = 1000,
  pauseBeforeType = 500,
  className = "",
  style = {},
}: TypewriterProps) {
  const [displayText, setDisplayText] = useState("")
  const [phase, setPhase] = useState<"delay" | "typing" | "pause" | "deleting">("delay")
  const [cursorVisible, setCursorVisible] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const cursorBlink = setInterval(() => {
      setCursorVisible((prev) => !prev)
    }, 500)
    return () => clearInterval(cursorBlink)
  }, [mounted])

  useEffect(() => {
    if (!mounted) return

    let timer: NodeJS.Timeout

    switch (phase) {
      case "delay":
        timer = setTimeout(() => setPhase("typing"), delay)
        break

      case "typing":
        if (displayText.length < text.length) {
          timer = setTimeout(() => {
            setDisplayText((prev) => prev + text.charAt(prev.length))
          }, speed)
        } else {
          timer = setTimeout(() => setPhase("deleting"), pauseBeforeDelete)
        }
        break

      case "deleting":
        if (displayText.length > 0) {
          timer = setTimeout(() => {
            setDisplayText((prev) => prev.slice(0, -1))
          }, deleteSpeed)
        } else {
          timer = setTimeout(() => setPhase("typing"), pauseBeforeType)
        }
        break
    }

    return () => clearTimeout(timer)
  }, [mounted, phase, displayText, delay, speed, deleteSpeed, pauseBeforeDelete, pauseBeforeType, text])

  if (!mounted) {
    return <span className={className} style={style}>{text}</span>
  }

  return (
    <span className={className} style={style}>
      {displayText}
      {cursorVisible && <span className="text-blue-400 animate-pulse">|</span>}
    </span>
  )
}
