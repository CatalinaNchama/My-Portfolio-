"use client"

import { useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Star, Award } from "lucide-react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

export default function Achievements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const achievements = [
    {
      title: "Best International Student of the Year 2024",
      description:
        "Recognized for outstanding academic performance and contributions to the international student community.",
      icon: <Trophy className="h-6 w-6" />,
      image: "/images/best-international-student.png",
    },
    {
      title: "Best Senator of the Year",
      description: "Recognized for exceptional leadership and representation in the university senate.",
      icon: <Trophy className="h-6 w-6" />,
      image: "/images/experience1.jpeg",
    },
    {
      title: "Entrepreneur Student of the Year",
      description: "Awarded for demonstrating outstanding entrepreneurial skills and innovative business initiatives.",
      icon: <Star className="h-6 w-6" />,
      image: "/images/experience2.jpeg",
    },
    {
      title: "Most Outstanding Student of the Year 2025",
      description: "Honored for academic excellence, leadership, and significant contributions to university life.",
      icon: <Award className="h-6 w-6" />,
      image: "/images/achievement.jpeg",
    },
  ]

  return (
    <section id="achievements" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-teal-500/5 dark:from-cyan-900/10 dark:via-transparent dark:to-teal-900/10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
            Achievements
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-600 to-cyan-500 mx-auto"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Recognition and awards received throughout my academic and professional journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <Card className="overflow-hidden h-full bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border-teal-500/20 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-500">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={achievement.image || "/placeholder.svg"}
                    alt={achievement.title}
                    fill
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-full bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-600 dark:text-teal-400">
                      {achievement.icon}
                    </div>
                    <CardTitle className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
                      {achievement.title}
                    </CardTitle>
                  </div>
                  <CardDescription>{achievement.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded-full bg-gradient-to-r from-teal-600 to-cyan-500"></div>
                    <span className="text-sm font-medium">Valley View University</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
