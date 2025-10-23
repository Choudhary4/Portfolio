"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface LoadingScreenProps {
  onLoadingComplete: () => void
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState("Initializing...")
  const [isComplete, setIsComplete] = useState(false)

  const [particles, setParticles] = useState<{ x: number; y: number; delay: number; duration: number }[]>([])

  const loadingSteps = [
    { text: "Initializing...", duration: 800 },
    { text: "Loading 3D Models...", duration: 1200 },
    { text: "Setting up Portfolio...", duration: 1000 },
    { text: "Almost Ready...", duration: 600 },
    { text: "Welcome!", duration: 400 },
  ]

  useEffect(() => {
    let currentStep = 0
    let currentProgress = 0
    const totalDuration = loadingSteps.reduce((sum, step) => sum + step.duration, 0)

    const updateProgress = () => {
      if (currentStep < loadingSteps.length) {
        const step = loadingSteps[currentStep]
        setLoadingText(step.text)

        const stepProgress = (step.duration / totalDuration) * 100
        const targetProgress = currentProgress + stepProgress

        // Animate progress for this step
        const progressInterval = setInterval(() => {
          setProgress((prev) => {
            const newProgress = prev + 2
            if (newProgress >= targetProgress) {
              clearInterval(progressInterval)
              currentProgress = targetProgress
              currentStep++

              if (currentStep < loadingSteps.length) {
                setTimeout(updateProgress, 100)
              } else {
                // Loading complete
                setTimeout(() => {
                  setIsComplete(true)
                  setTimeout(onLoadingComplete, 800)
                }, 500)
              }
              return targetProgress
            }
            return newProgress
          })
        }, 20)
      }
    }

    const timer = setTimeout(updateProgress, 500)
    return () => clearTimeout(timer)
  }, [onLoadingComplete])

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }).map(() => ({
      x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
      y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 1000),
      delay: Math.random() * 2,
      duration: Math.random() * 3 + 2,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center"
        >
          {/* Background Animation */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 animate-pulse" />

            {/* Floating Particles */}
     {particles.map((particle, i) => (
  <motion.div
    key={i}
    className="absolute w-1 h-1 bg-blue-400 rounded-full"
    initial={{
      x: particle.x,
      y: particle.y,
      opacity: 0,
    }}
    animate={{
      y: [particle.y, -100],
      opacity: [0, 1, 0],
    }}
    transition={{
      duration: particle.duration,
      repeat: Number.POSITIVE_INFINITY,
      delay: particle.delay,
    }}
  />
))}

          </div>

          {/* Main Loading Content */}
          <div className="relative z-10 text-center px-4 max-w-md w-full">
            {/* Logo/Name */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                Saurabh Kumar
              </h1>
              <p className="text-gray-400 text-lg">Full Stack Developer</p>
            </motion.div>

            {/* Loading Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mb-8"
            >
              {/* Circular Progress */}
              <div className="relative w-32 h-32 mx-auto mb-6">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background Circle */}
                  <circle cx="50" cy="50" r="45" stroke="rgba(59, 130, 246, 0.1)" strokeWidth="8" fill="none" />
                  {/* Progress Circle */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: progress / 100 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    style={{
                      strokeDasharray: "283", // 2 * π * 45
                      strokeDashoffset: 283 - (283 * progress) / 100,
                    }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="50%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Progress Percentage */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    key={Math.floor(progress)}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-2xl font-bold text-white"
                  >
                    {Math.floor(progress)}%
                  </motion.span>
                </div>
              </div>

              {/* Loading Text */}
              <motion.p
                key={loadingText}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-gray-300 text-lg font-medium"
              >
                {loadingText}
              </motion.p>
            </motion.div>

            {/* Loading Bar */}
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "100%" }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="w-full bg-gray-800 rounded-full h-2 overflow-hidden"
            >
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </motion.div>

            {/* Loading Dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex justify-center space-x-2 mt-6"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-blue-400 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </motion.div>
          </div>

          {/* Corner Decorations */}
          <div className="absolute top-4 left-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full"
            />
          </div>
          <div className="absolute bottom-4 right-4">
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-6 h-6 border-2 border-purple-400 border-b-transparent rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
