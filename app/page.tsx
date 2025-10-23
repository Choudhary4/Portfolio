"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import dynamic from "next/dynamic"

const Spline = dynamic(() => import("@/components/spline-wrapper"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-transparent" />,
})






import { Github, Linkedin, Mail, ExternalLink, Moon, Sun, Menu, X, ChevronDown, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Typewriter } from "@/components/typewriter"
import { LoadingScreen } from "@/components/loading-screen"

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  const navigation = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ]

  const experiences = [
    {
      title: "Software Developer Intern",
      company: "Asiatic Society for Social Science Research",
      duration: "January 2025 – February 2025",
      location: "Remote",
      description: [
        "Developed a web application for academic result management using MERN stack",
        "Integrated Google Drive API to securely store and retrieve academic records and documents",
        "Designed a role-based authentication system for administrators, teachers, and students",
        "Optimized database queries, improving system performance by 30%",
      ],
      tech: ["MERN Stack", "Google Drive API", "Authentication", "Database Optimization"],
    },
    {
      title: "Freelance Full-Stack Developer",
      company: "Self-Employed",
      duration: "December 2024 – January 2025",
      location: "Work From Home",
      description: [
        "Designed and built a fully functional MERN stack web application for a client",
        "Implemented authentication, real-time data updates, and API integrations",
        "Developed an interactive dashboard with analytics and reporting features",
        "Ensured mobile responsiveness and cross-browser compatibility for all users",
      ],
      tech: ["MERN Stack", "Real-time Updates", "Dashboard", "Mobile Responsive"],
    },
  ]

  const projects = [
    {
      title: "Real-Time Chat Application",
      date: "November 2024",
      description: "Developed a real-time chat application using the MERN stack with WebSockets for instant messaging",
      features: [
        "Responsive and user-friendly UI using React.js and Tailwind CSS",
        "WebSocket technology (Socket.io) for real-time message delivery with typing indicators",
        "Secure user authentication with JWT-based login and signup",
      ],
      tech: ["MERN Stack", "WebSockets", "Socket.io", "React.js", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Educational Platform",
      date: "July 2023",
      description: "Built an educational platform enabling instructors to sell courses and students to track progress",
      features: [
        "Course creation, sales analytics, and student progress tracking",
        "Integrated secure payment gateway for seamless transactions",
        "Cloud-based storage for hosting video content",
      ],
      tech: ["MERN Stack", "Payment Gateway", "Cloud Storage"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Research Article Management Web App",
      date: "July 2024",
      description:
        "Developed a platform to store, manage, and analyze research articles with advanced search capabilities",
      features: [
        "Detailed article management features and data visualization tools",
        "User-friendly interface for seamless navigation",
        "Analysis of research trends with advanced search",
      ],
      tech: ["MERN Stack", "Data Visualization", "Advanced Search"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ]

  const skills = {
    Programming: [
      { name: "JavaScript", level: 95 },
      { name: "Python", level: 88 },
      { name: "C/C++", level: 85 },
      { name: "Golang", level: 75 },
    ],
    "Web Development": [
      { name: "React.js", level: 95 },
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 88 },
      { name: "MongoDB", level: 85 },
    ],
    "Tools & Technologies": [
      { name: "Git", level: 90 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Redux", level: 85 },
      { name: "Cloudinary", level: 80 },
    ],
  }

  const education = [
    {
      degree: "Bachelor of Technology (Information Technology)",
      institution: "Rajiv Gandhi Institute of Petroleum Technology",
      cgpa: "7.30",
      year: "2022-2026",
      rollNo: "22IT3043",
    },
    {
      degree: "Senior Secondary",
      institution: "RBSE Board",
      cgpa: "98.40%",
      year: "2021",
    },
    {
      degree: "Secondary",
      institution: "RBSE Board",
      cgpa: "90.67%",
      year: "2019",
    },
  ]

  const achievements = [
    {
      title: "DSA Problem Solving",
      description: "Solved 200+ DSA questions on platforms like LeetCode and CodeStudio",
      year: "2025",
    },
    {
      title: "JEE Advanced AIR 21,570",
      description: "Secured an All India Rank (AIR) of 21,570 in JEE Advanced",
      year: "2022",
    },
    {
      title: "Technical Head",
      description: "Technical Head at Kaltrang",
      year: "2025",
    },
  ]
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()

  const form = e.currentTarget
const formData = {
  name: (form.elements.namedItem("name") as HTMLInputElement)?.value || "",
  email: (form.elements.namedItem("email") as HTMLInputElement)?.value || "",
  message: (form.elements.namedItem("message") as HTMLTextAreaElement)?.value || "",
}


  console.log("Demo Form Submission:", formData)
  alert("Thanks for your message! (Demo only)")
  form.reset()
}




  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
    setMobileMenuOpen(false)
  }

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  return (
    <>
      <LoadingScreen onLoadingComplete={handleLoadingComplete} />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className={`min-h-screen transition-colors duration-300 ${darkMode ? "dark" : ""}`}
      >
        <nav className="fixed top-0 w-full z-50 bg-black/10 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              >
                Saurabh Kumar
              </motion.div>
              <div className="hidden md:flex space-x-8">
                {navigation.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href.slice(1))}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setDarkMode(!darkMode)}
                  className="text-gray-300 hover:text-white"
                >
                  {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden text-gray-300 hover:text-white"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </div>
            </div>
          </div>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden bg-black/20 backdrop-blur-md border-t border-white/10"
            >
              <div className="px-4 py-4 space-y-2">
                {navigation.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href.slice(1))}
                    className="block w-full text-left text-gray-300 hover:text-white py-2"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </nav>

        <section
          id="home"
          className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900"
        >
          <div className="absolute inset-0 z-0">
            <Spline
              scene="https://prod.spline.design/A2yXC0cNxyGoAajY/scene.splinecode"
              style={{ width: "100%", height: "100%" }}
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative z-10 text-center px-4"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent min-h-[1.2em]"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              <Typewriter
                text="Saurabh Kumar"
                speed={200}
                deleteSpeed={200}
                pauseBeforeDelete={1500}
                pauseBeforeType={800}
                className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              />
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="text-xl md:text-2xl text-gray-300 mb-2"
            >
              Full Stack Developer & Software Engineer
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="text-lg text-gray-400 mb-8"
            >
              B.Tech IT Student at RGIPT | MERN Stack Specialist
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <Button
                onClick={() => scrollToSection("projects")}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                View Projects
              </Button>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
          >
            <ChevronDown className="w-6 h-6 text-white animate-bounce" />
          </motion.div>
        </section>

        <section id="about" className="py-20 bg-gray-900">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                About <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Me</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <p className="text-lg text-gray-300 leading-relaxed">
                  I'm a passionate full-stack developer currently pursuing B.Tech in Information Technology at Rajiv
                  Gandhi Institute of Petroleum Technology. With hands-on experience in the MERN stack, I specialize in
                  building scalable web applications and solving complex problems.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  I have successfully completed internships and freelance projects, optimizing system performance by 30%
                  and delivering user-friendly applications. I'm also an active problem solver with 200+ DSA questions
                  solved on various platforms.
                </p>

                <div className="pt-4">
                  <h3 className="text-xl font-semibold text-white mb-4">Education</h3>
                  <div className="space-y-4">
                    {education.map((edu, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="border-l-2 border-blue-400 pl-4 hover:border-blue-300 transition-colors"
                      >
                        <h4 className="font-semibold text-blue-300">{edu.degree}</h4>
                        <p className="text-gray-300 text-sm">{edu.institution}</p>
                        <p className="text-gray-400 text-sm">{edu.cgpa} | {edu.year}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700">
                  <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                    <span className="text-5xl">👨‍💻</span>
                  </div>
                  <h3 className="text-xl font-bold text-white text-center mb-2">Full Stack Developer</h3>
                  <p className="text-gray-400 text-center mb-4">MERN Stack Specialist</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {["React", "Node.js", "MongoDB", "Express"].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-500/10 text-blue-300 text-sm rounded border border-blue-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-white">Key Achievements</h3>
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 hover:border-blue-500/50 transition-colors"
                    >
                      <h4 className="font-semibold text-blue-300">{achievement.title}</h4>
                      <p className="text-gray-300 text-sm mt-1">{achievement.description}</p>
                      <span className="text-gray-400 text-xs">{achievement.year}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="experience" className="py-20 bg-black">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                Professional <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Journey</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto" />
            </motion.div>

            <div className="relative space-y-12">
              {/* Simple vertical line for timeline */}
              <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-purple-400" />

              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative md:pl-20"
                >
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute left-[1.875rem] top-6 w-2 h-2 rounded-full bg-blue-400" />

                  <Card className="bg-gray-900/80 border-gray-700/50 hover:border-blue-500/50 transition-colors duration-300">
                    <CardHeader>
                      <CardTitle className="text-white text-xl">
                        {exp.title}
                      </CardTitle>
                      <CardDescription className="text-blue-400 font-semibold">
                        {exp.company}
                      </CardDescription>
                      <div className="flex flex-wrap items-center gap-3 text-gray-400 text-sm mt-2">
                        <span className="px-3 py-1 bg-blue-500/10 rounded-full">{exp.duration}</span>
                        <span className="px-3 py-1 bg-purple-500/10 rounded-full">{exp.location}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 mb-4">
                        {exp.description.map((item, i) => (
                          <li key={i} className="text-gray-300 flex items-start gap-2">
                            <span className="text-blue-400 mt-1">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="text-xs border-blue-500/30 bg-blue-500/5 text-blue-300"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-20 bg-gray-900">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Featured Projects</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 hover:border-blue-500/50 transition-all duration-300 group h-full">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-white group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </CardTitle>
                        <span className="text-gray-400 text-sm">{project.date}</span>
                      </div>
                      <CardDescription className="text-gray-400">{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-1 mb-4">
                        {project.features.map((feature, i) => (
                          <li key={i} className="text-gray-300 text-sm flex items-start">
                            <span className="text-blue-400 mr-2">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs border-gray-600 text-gray-300">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-4">
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                        >
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="py-20 bg-black">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Technical Skills</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              {Object.entries(skills).map(([category, skillList], categoryIndex) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white text-center">{category}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {skillList.map((skill, index) => (
                        <div key={skill.name}>
                          <div className="flex justify-between mb-2">
                            <span className="text-gray-300">{skill.name}</span>
                            <span className="text-blue-400">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              transition={{ duration: 0.6, delay: index * 0.05 }}
                              viewport={{ once: true }}
                              className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 bg-gray-900">
          <div className="max-w-4xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Get In Touch</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-6"></div>
              <p className="text-xl text-gray-300">Ready to collaborate? Let's build something amazing together!</p>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Send a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <Input
                        placeholder="Your Name"
                        name="name"
                        className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                        required
                      />
                      <Input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                        required
                      />
                      <Textarea
                        placeholder="Your Message"
                        name="message"
                        rows={5}
                        className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                        required
                      />
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      >
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">Connect With Me</h3>
                  <p className="text-gray-300 mb-6">
                    Feel free to reach out for collaborations, opportunities, or just to say hello!
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Phone className="w-5 h-5 text-blue-400" />
                    <span>+91-7976695687</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Mail className="w-5 h-5 text-blue-400" />
                    <span>saurabhkuntal91@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Mail className="w-5 h-5 text-blue-400" />
                    <span>22it3043@rgipt.ac.in</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300">
                    <MapPin className="w-5 h-5 text-blue-400" />
                    <span>Rajiv Gandhi Institute of Petroleum Technology</span>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <Button
                    size="icon"
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                    asChild
                  >
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <Github className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                    asChild
                  >
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                  >
                    <Mail className="w-5 h-5" />
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <footer className="py-8 bg-black border-t border-gray-800">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Saurabh Kumar. Built with Next.js, Tailwind CSS, and Spline.
            </p>
            <p className="text-gray-500 text-sm mt-2">Roll No: 22IT3043 | B.Tech IT Student at RGIPT</p>
          </div>
        </footer>
      </motion.div>
    </>
  )
}
