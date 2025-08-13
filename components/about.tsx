"use client"

import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const languages = [
    { name: "Spanish", level: "First Language" },
    { name: "English", level: "Proficient" },
    { name: "French", level: "Elementary" },
  ]

  return (
    <section id="about" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-teal-500/5 via-transparent to-cyan-500/5 dark:from-teal-900/10 dark:via-transparent dark:to-cyan-900/10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
            About Me
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-600 to-cyan-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
              Who I Am
            </h3>
            <p className="text-muted-foreground mb-6">
              I'm a UI/UX Designer and IT Professional with experience in technology-related roles. Currently pursuing a
              Bachelor of Science in Computer Science at Valley View University, I'm passionate about creating
              user-friendly digital experiences and solving technical problems.
            </p>
            <p className="text-muted-foreground mb-6">
              My background includes IT support, graphic design, and leadership roles. I'm committed to continuous
              learning and staying updated with industry trends to ensure organizational success.
            </p>

            <div className="mb-6">
              <h4 className="font-medium mb-2 text-teal-500 dark:text-teal-400">Languages</h4>
              <div className="flex flex-wrap gap-2">
                {languages.map((language, index) => (
                  <motion.div
                    key={language.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  >
                    <Card className="inline-flex bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border-teal-500/20">
                      <CardContent className="p-3">
                        <span className="font-medium">{language.name}</span>
                        <span className="text-xs text-muted-foreground ml-2">{language.level}</span>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2 text-teal-500 dark:text-teal-400">Current Positions</h4>
              <div className="flex flex-wrap gap-2">
                {["Secretary", "Off-Campus Rep at Senate", "IT Assistant"].map((position, index) => (
                  <motion.div
                    key={position}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                  >
                    <Badge
                      variant="secondary"
                      className="text-sm bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-700 dark:text-teal-300"
                    >
                      {position}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="grid grid-cols-1 gap-4">
              <div className="relative h-[400px] w-[300px] rounded-lg overflow-hidden shadow-xl shadow-teal-500/10">
                <Image src="/images/about.jpeg" alt="Maria Amparo Ndoho" fill className="object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white text-lg font-medium">Maria Amparo Ndoho</h3>
                  <p className="text-white/80 text-sm">UI/UX Designer & IT Professional</p>
                </div>
              </div>
              <div className="relative h-[200px] w-[300px] rounded-lg overflow-hidden shadow-xl shadow-teal-500/10">
                <Image
                  src="/images/best-international-student.png"
                  alt="Maria Amparo Ndoho"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
