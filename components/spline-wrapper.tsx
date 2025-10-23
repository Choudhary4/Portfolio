"use client"

import { useEffect, useRef, useState } from "react"

interface SplineWrapperProps {
  scene: string
  style?: React.CSSProperties
  className?: string
}

export default function SplineWrapper({ scene, style, className }: SplineWrapperProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let splineApp: any = null

    const loadSpline = async () => {
      try {
        const { Application } = await import("@splinetool/runtime")

        if (canvasRef.current && !splineApp) {
          splineApp = new Application(canvasRef.current)
          await splineApp.load(scene)
          setIsLoaded(true)
        }
      } catch (err) {
        console.error("Error loading Spline:", err)
        setError("Failed to load 3D scene")
      }
    }

    loadSpline()

    return () => {
      if (splineApp) {
        try {
          splineApp.dispose()
        } catch (err) {
          console.error("Error disposing Spline:", err)
        }
      }
    }
  }, [scene])

  return (
    <div style={style} className={className}>
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          ...style,
        }}
      />
      {error && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(255, 255, 255, 0.5)",
          }}
        >
          {error}
        </div>
      )}
    </div>
  )
}
