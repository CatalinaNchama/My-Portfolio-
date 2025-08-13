"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function ModeToggle() {
  const { setTheme, theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <Button variant="ghost" size="icon" className="opacity-0" />
  }

  // Use resolvedTheme to get the actual theme that's applied
  const currentTheme = resolvedTheme || theme || "dark"
  const isDark = currentTheme === "dark"

  return (
    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className="rounded-full border-teal-500/30 bg-background/50 backdrop-blur-sm"
        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      >
        <Sun className={`h-[1.2rem] w-[1.2rem] text-yellow-500 ${isDark ? "scale-0" : "scale-100"} transition-all`} />
        <Moon
          className={`absolute h-[1.2rem] w-[1.2rem] text-teal-400 ${isDark ? "scale-100" : "scale-0"} transition-all`}
        />
        <span className="sr-only">Toggle theme</span>
      </Button>
    </motion.div>
  )
}
