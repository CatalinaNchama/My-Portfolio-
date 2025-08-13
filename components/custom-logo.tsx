"use client"

import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import Image from "next/image"

interface CustomLogoProps {
  size?: number
  className?: string
  showText?: boolean
}

export default function CustomLogo({ size = 40, className = "", showText = true }: CustomLogoProps) {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isDark = theme === "dark"
  const scale = size / 100
  const textColor = isDark ? "#E0F2FE" : "#0E7490"
  const gradientStart = isDark ? "#0F766E" : "#CCFBF1"
  const gradientEnd = isDark ? "#0E7490" : "#A5F3FC"

  // Animation variants for the letters
  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + i * 0.1,
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    }),
  }

  return (
    <motion.div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background circle with gradient */}
      <motion.div
        className="absolute inset-0 rounded-full overflow-hidden border-4 border-teal-500/30"
        style={{
          boxShadow: isDark ? "0 0 15px rgba(20, 184, 166, 0.3)" : "0 0 15px rgba(20, 184, 166, 0.2)",
        }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Profile image */}
        <Image
          src="/images/best-international-student.png"
          alt="Maria Amparo Ndoho"
          fill
          className="object-cover object-center"
          priority
        />
      </motion.div>

      {/* MANEN text overlay */}
      {showText && (
        <motion.div
          className="absolute top-4 flex justify-center items-center z-10 bg-teal-500/70 dark:bg-teal-800/70 px-3 py-1 rounded-full backdrop-blur-sm"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <span className="text-white font-bold" style={{ fontSize: `${14 * scale}px` }}>
            MANEN
          </span>
        </motion.div>
      )}

      {/* Animated ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-white/30 dark:border-white/20"
        style={{
          boxSizing: "border-box",
          zIndex: 5,
        }}
        initial={{ scale: 1.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      />

      {/* Pulsing effect */}
      <motion.div
        className="absolute inset-0 rounded-full bg-white/10 dark:bg-white/5"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.7, 0.3, 0.7],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
        }}
        style={{ zIndex: 5 }}
      />
    </motion.div>
  )
}
