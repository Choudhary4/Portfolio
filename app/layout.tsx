import type React from "react"
import type { Metadata } from "next"
import { Inter, Orbitron } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
})

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700", "800", "900"],
})

export const metadata: Metadata = {
  title: "Saurabh Kumar - Full Stack Developer & Software Engineer",
  description:
    "Portfolio of Saurabh Kumar, a passionate full-stack developer and B.Tech IT student at RGIPT, specializing in MERN stack development and problem solving.",
  keywords: ["portfolio", "full-stack developer", "MERN stack", "React", "Node.js", "Software Engineer", "RGIPT"],
  authors: [{ name: "Saurabh Kumar" }],
  openGraph: {
    title: "Saurabh Kumar - Full Stack Developer & Software Engineer",
    description: "Portfolio showcasing MERN stack projects, internship experience, and technical skills",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${orbitron.variable} font-sans antialiased`} suppressHydrationWarning>{children}</body>
    </html>
  )
}
