"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, Twitter } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation"
import CustomLogo from "./custom-logo"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current)
      }
    }
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-teal-500/5 to-cyan-500/5 dark:from-teal-900/10 dark:to-cyan-900/10"></div>

      <div className="container mx-auto px-4 z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <CustomLogo size={280} showText={true} />
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Maria Amparo Ndoho
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="h-12 mb-8"
          >
            <TypeAnimation
              sequence={[
                "UI/UX Designer",
                2000,
                "IT Professional",
                2000,
                "Secretary",
                2000,
                "Off-Campus Rep at Senate",
                2000,
                "IT Assistant",
                2000,
              ]}
              wrapper="h2"
              speed={50}
              className="text-xl md:text-2xl text-teal-400 dark:text-teal-300 font-medium"
              repeat={Number.POSITIVE_INFINITY}
            />
          </motion.div>

          <motion.p
            className="max-w-2xl text-center mb-8 text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            Experienced professional with a strong background in technology-related roles. Proficient in software and
            technical support, skilled in problem solving and capable of managing projects.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Button
              className="bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white border-none"
              size="lg"
              asChild
            >
              <Link href="#contact">Get In Touch</Link>
            </Button>
            <Button variant="outline" size="lg" className="border-teal-500 hover:bg-teal-500/10" asChild>
              <Link href="#projects">View Projects</Link>
            </Button>
          </motion.div>

          <motion.div
            className="flex space-x-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            {[
              {
                icon: <Linkedin className="h-5 w-5" />,
                href: "https://www.linkedin.com/feed/?trk=404_page",
                label: "LinkedIn",
              },
              { icon: <Github className="h-5 w-5" />, href: "https://github.com/CatalinaNchama", label: "GitHub" },
              { icon: <Twitter className="h-5 w-5" />, href: "https://x.com/ebananzang90635?s=21", label: "Twitter" },
              { icon: <Mail className="h-5 w-5" />, href: "mailto:Catrinamor92@gmail.com", label: "Email" },
              {
                icon: (
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                ),
                href: "https://www.instagram.com/manentech?igsh=MWE0YXJ3ZzBvaDF2cQ%3D%3D&utm_source=qr",
                label: "Instagram",
              },
            ].map((social, index) => (
              <motion.div key={social.label} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full border-teal-500/30 bg-background/50 backdrop-blur-sm"
                  asChild
                >
                  <Link href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.icon}
                    <span className="sr-only">{social.label}</span>
                  </Link>
                </Button>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="animate-bounce"
          >
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-teal-500 hover:text-teal-600 hover:bg-teal-500/10"
              asChild
            >
              <Link href="#about">
                <ArrowDown className="h-6 w-6" />
                <span className="sr-only">Scroll Down</span>
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
